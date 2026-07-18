/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx64=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx64:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx64 || [];
function gz$gwx64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_1)return __WXML_GLOBAL__.ops_cached.$gwx64_1
__WXML_GLOBAL__.ops_cached.$gwx64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_1);return __WXML_GLOBAL__.ops_cached.$gwx64_1
}
function gz$gwx64_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_2)return __WXML_GLOBAL__.ops_cached.$gwx64_2
__WXML_GLOBAL__.ops_cached.$gwx64_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_2);return __WXML_GLOBAL__.ops_cached.$gwx64_2
}
function gz$gwx64_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_3)return __WXML_GLOBAL__.ops_cached.$gwx64_3
__WXML_GLOBAL__.ops_cached.$gwx64_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-container'])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
Z([3,'14px'])
Z([3,'12px'])
Z([[2,'==='],[[7],[3,'type']],[1,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_3);return __WXML_GLOBAL__.ops_cached.$gwx64_3
}
function gz$gwx64_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_4)return __WXML_GLOBAL__.ops_cached.$gwx64_4
__WXML_GLOBAL__.ops_cached.$gwx64_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_4);return __WXML_GLOBAL__.ops_cached.$gwx64_4
}
function gz$gwx64_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_5)return __WXML_GLOBAL__.ops_cached.$gwx64_5
__WXML_GLOBAL__.ops_cached.$gwx64_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[0])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_5);return __WXML_GLOBAL__.ops_cached.$gwx64_5
}
function gz$gwx64_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_6)return __WXML_GLOBAL__.ops_cached.$gwx64_6
__WXML_GLOBAL__.ops_cached.$gwx64_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onButtonTap'])
Z([3,'form-button--wrap'])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_6);return __WXML_GLOBAL__.ops_cached.$gwx64_6
}
function gz$gwx64_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_7)return __WXML_GLOBAL__.ops_cached.$gwx64_7
__WXML_GLOBAL__.ops_cached.$gwx64_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_7);return __WXML_GLOBAL__.ops_cached.$gwx64_7
}
function gz$gwx64_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_8)return __WXML_GLOBAL__.ops_cached.$gwx64_8
__WXML_GLOBAL__.ops_cached.$gwx64_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpen']])
Z([3,'onAfterload'])
Z([[7],[3,'bizName']])
Z([3,'更多精选商品'])
Z([1,20])
Z([3,'recommend'])
Z([[7],[3,'loadMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_8);return __WXML_GLOBAL__.ops_cached.$gwx64_8
}
function gz$gwx64_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_9)return __WXML_GLOBAL__.ops_cached.$gwx64_9
__WXML_GLOBAL__.ops_cached.$gwx64_9=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx64_9);return __WXML_GLOBAL__.ops_cached.$gwx64_9
}
function gz$gwx64_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_10)return __WXML_GLOBAL__.ops_cached.$gwx64_10
__WXML_GLOBAL__.ops_cached.$gwx64_10=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx64_10);return __WXML_GLOBAL__.ops_cached.$gwx64_10
}
function gz$gwx64_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_11)return __WXML_GLOBAL__.ops_cached.$gwx64_11
__WXML_GLOBAL__.ops_cached.$gwx64_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'curComponentData']],[3,'style']])
Z([3,'handleTrigger'])
Z([3,'handleUpdateProgress'])
Z([[6],[[7],[3,'curComponentData']],[3,'bubble']])
Z([[6],[[7],[3,'curComponentData']],[3,'canPlay']])
Z([[6],[[7],[3,'curComponentData']],[3,'duration']])
Z([[6],[[7],[3,'curComponentData']],[3,'formatedDuration']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'curComponentData']],[3,'isLoading']])
Z([[6],[[7],[3,'curComponentData']],[3,'loadingIcon']])
Z([[7],[3,'logo']])
Z([[6],[[7],[3,'curComponentData']],[3,'loop']])
Z([[6],[[7],[3,'curComponentData']],[3,'playerImg']])
Z([[6],[[7],[3,'curComponentData']],[3,'reload']])
Z([[6],[[7],[3,'curComponentData']],[3,'src']])
Z([[6],[[7],[3,'curComponentData']],[3,'status']])
Z([[6],[[7],[3,'curComponentData']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_11);return __WXML_GLOBAL__.ops_cached.$gwx64_11
}
function gz$gwx64_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_12)return __WXML_GLOBAL__.ops_cached.$gwx64_12
__WXML_GLOBAL__.ops_cached.$gwx64_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'search-position__wrap '],[[2,'?:'],[[7],[3,'isStartFixed']],[1,'search-position__wrap--fixed'],[1,'']]])
Z([a,[3,'top:'],[[7],[3,'stickyTop']],[3,'px; transition: linear top '],[[7],[3,'transitionTime']],[3,'ms;']])
Z([[7],[3,'isAlignLeft']])
Z([1,true])
Z([a,[3,'search-input__'],[[7],[3,'borderMethodStyle']]])
Z([a,[3,'background-color: '],[[7],[3,'borderStyleColor']],[3,';height: '],[[7],[3,'borderStyleHeight']],[3,'px;']])
Z([[2,'?:'],[[7],[3,'scrollWords']],[1,''],[[2,'||'],[[6],[[7],[3,'hotSearchKeys']],[1,0]],[1,'搜索商品']]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'textAlignMethod']],[1,1]],[[7],[3,'scrollWords']]],[1,'margin-right: 200px'],[1,'']])
Z([a,[3,'height: '],[[7],[3,'componentHeight']],[3,'px;padding: 5px 15px; background-color: '],[[7],[3,'searchBg']],[3,';']])
Z([[7],[3,'textColor']])
Z([[7],[3,'scrollWords']])
Z([[7],[3,'showScan']])
Z([3,'handleScanIconTap'])
Z([3,'scan_icon'])
Z(z[9])
Z([3,'scan'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_12);return __WXML_GLOBAL__.ops_cached.$gwx64_12
}
function gz$gwx64_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_13)return __WXML_GLOBAL__.ops_cached.$gwx64_13
__WXML_GLOBAL__.ops_cached.$gwx64_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-image '],[[2,'+'],[1,'cap-image__'],[[7],[3,'useScene']]],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'imageStyle']],[[6],[[7],[3,'IMAGE_STYLE_MAP']],[3,'shadow']]],[1,'cap-image__img-shadow'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'cornerType']],[[6],[[7],[3,'CORNER_TYPE_MAP']],[3,'fillet']]],[1,'cap-image__fillet'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'currentItemHasTitle']],[1,'has-title'],[1,'']]])
Z([a,[3,'margin: 0 '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'SHOW_TYPES']],[3,'SWIPE']],[[7],[3,'showType']]],[[2,'==='],[[6],[[7],[3,'SHOW_TYPES']],[3,'SLIDE']],[[7],[3,'showType']]]],[1,0],[[7],[3,'pageMargin']]],[3,'px; background-color: '],[[2,'||'],[[2,'&&'],[[7],[3,'backgroundColor']],[[7],[3,'backgroundColor']]],[1,'transparent']]])
Z([[2,'==='],[[7],[3,'showType']],[1,'swipe']])
Z([1,true])
Z([3,'handleImageChange'])
Z(z[3])
Z([3,'cap-image-swiper'])
Z([a,[3,'height: '],[[2,'+'],[[7],[3,'swipeHeight']],[[2,'?:'],[[2,'==='],[[7],[3,'imageStyle']],[[6],[[7],[3,'IMAGE_STYLE_MAP']],[3,'shadow']]],[1,60],[1,0]]],[3,'rpx;']])
Z([3,'item'])
Z([[7],[3,'listData']])
Z([3,'unique'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'linkType']],[1,'chat']])
Z([3,'handleImageClick'])
Z([[7],[3,'index']])
Z([3,'position: absolute;'])
Z([[9],[[9],[[9],[[8],'swipeHeight',[[7],[3,'swipeHeight']]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[10],[[7],[3,'item']]]],[[8],'pageMargin',[[7],[3,'pageMargin']]]])
Z([3,'image-item-swiper'])
Z(z[3])
Z([3,'handleContactBack'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'businessId']],[1,'']])
Z([3,'image-swipe-btn--transparent chat-btn'])
Z([3,'contact'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'sourceParam']],[1,'']])
Z([[9],[[9],[[8],'swipeHeight',[[7],[3,'swipeHeight']]],[[10],[[7],[3,'item']]]],[[8],'pageMargin',[[7],[3,'pageMargin']]]])
Z(z[16])
Z([[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,1]])
Z([[2,'||'],[[2,'=='],[[7],[3,'indicator']],[1,1]],[[2,'=='],[[7],[3,'indicator']],[1,2]]])
Z([[2,'=='],[[7],[3,'indicator']],[1,3]])
Z([3,'main-bg'])
Z([3,'cap-indicator__dot--active'])
Z([[2,'=='],[[7],[3,'indicator']],[1,4]])
Z([[2,'==='],[[7],[3,'showType']],[1,'slide']])
Z([3,'index'])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'linkType']],[1,'chat']])
Z(z[18])
Z(z[19])
Z([3,'image-slide-btn--transparent chat-btn image__scrollview-item'])
Z(z[21])
Z(z[22])
Z([[9],[[9],[[9],[[8],'borderWidth',[[7],[3,'borderWidth']]],[[8],'slideShowCnt',[[7],[3,'slideShowCnt']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[10],[[7],[3,'item']]]])
Z([3,'image-item-scroll'])
Z(z[3])
Z(z[12])
Z([3,'image__scrollview-item'])
Z(z[13])
Z([[9],[[9],[[9],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]],[[8],'borderWidth',[[7],[3,'borderWidth']]]],[[8],'slideShowCnt',[[7],[3,'slideShowCnt']]]],[[10],[[7],[3,'item']]]])
Z(z[43])
Z([[2,'==='],[[7],[3,'showType']],[1,'image_nav']])
Z(z[32])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[36])
Z(z[18])
Z(z[19])
Z([3,'image-imgnav-btn--transparent chat-btn'])
Z(z[21])
Z(z[22])
Z([[9],[[9],[[9],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]],[[8],'backgroundColor',[[7],[3,'backgroundColor']]]],[[8],'color',[[7],[3,'color']]]],[[10],[[7],[3,'item']]]])
Z([3,'image-item-nav'])
Z(z[3])
Z(z[12])
Z(z[13])
Z(z[61])
Z(z[62])
Z([[2,'==='],[[7],[3,'showType']],[1,'text_nav']])
Z(z[32])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[36])
Z(z[18])
Z(z[19])
Z([3,'text-nav__itemview image-textnav-btn--transparent chat-btn'])
Z(z[21])
Z(z[22])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'fixedMode']],[1,'auto'],[[2,'+'],[[7],[3,'textNavShowWidth']],[1,'rpx']]],[3,'; background-color: '],[[7],[3,'backgroundColor']],[3,'; flex: '],[[2,'?:'],[[7],[3,'fixedMode']],[1,1],[1,'none']],[3,';']])
Z([[9],[[9],[[9],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]],[[8],'color',[[7],[3,'color']]]],[[10],[[7],[3,'item']]]],[[8],'fixedMode',[[7],[3,'fixedMode']]]])
Z([3,'text-item-nav'])
Z(z[3])
Z(z[12])
Z([3,'text-nav__itemview'])
Z(z[13])
Z([a,z[79][1],z[79][2],z[79][3],z[79][4],z[79][5],z[79][6],z[79][7]])
Z(z[80])
Z(z[81])
Z(z[3])
Z(z[32])
Z(z[8])
Z(z[9])
Z(z[32])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[10],[[7],[3,'item']]]],[[8],'componentIndex',[[7],[3,'componentIndex']]]],[[8],'hasHotArea',[[7],[3,'hasHotArea']]]],[[8],'margin',[[7],[3,'borderWidth']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'im',[[7],[3,'im']]]])
Z([3,'image-item-top2end'])
Z(z[43])
Z([[7],[3,'title']])
Z(z[62])
Z(z[97])
Z(z[81])
Z(z[16])
Z(z[97])
Z(z[95])
Z([3,'image__itemview image__top2end'])
Z([a,[3,'margin-bottom: '],[[7],[3,'margin']],[3,'px']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'linkType']],[1,'hotarea']],[[7],[3,'hotAreas']]],[[6],[[7],[3,'hotAreas']],[3,'length']]])
Z([3,'hotarea'])
Z([[7],[3,'hotAreas']])
Z(z[10])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'otherWeappAppid']])
Z(z[18])
Z([3,'handleHotareaNavigate'])
Z([3,'position: absolute; left: 0; right: 0; top: 0; bottom: 0;'])
Z([[7],[3,'hotarea']])
Z([[7],[3,'imageUrl']])
Z([[7],[3,'im']])
Z([[6],[[7],[3,'hotarea']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'otherWeappLink']])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'shortLink']])
Z([a,[3,'position: absolute; left: '],[[6],[[7],[3,'hotarea']],[3,'left']],[3,'rpx; top: '],[[6],[[7],[3,'hotarea']],[3,'top']],[3,'rpx; width: '],[[6],[[7],[3,'hotarea']],[3,'width']],[3,'rpx; height: '],[[6],[[7],[3,'hotarea']],[3,'height']],z[7][3]])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'useShortLink']],[1,'1']],[[2,'==='],[[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'useShortLink']],[1,1]]],[1,1],[1,0]])
Z(z[97])
})(__WXML_GLOBAL__.ops_cached.$gwx64_13);return __WXML_GLOBAL__.ops_cached.$gwx64_13
}
function gz$gwx64_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_14)return __WXML_GLOBAL__.ops_cached.$gwx64_14
__WXML_GLOBAL__.ops_cached.$gwx64_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'zan-search zan-cell '],[[2,'?:'],[[2,'&&'],[[7],[3,'onlySearch']],[[2,'!'],[[7],[3,'alignLeft']]]],[1,'center-placeholder'],[1,'']],[3,' '],[[7],[3,'searchClass']]])
Z([[7],[3,'searchStyle']])
Z([a,[3,'zan-cell__bd zan-search__form '],[[2,'?:'],[[7],[3,'useCancel']],[1,'zan-search__form--cancel'],[1,'']],[3,' input-class']])
Z([a,[3,'max-width: auto; '],[[7],[3,'inputStyle']]])
Z([3,'search__icon'])
Z([[7],[3,'textColor']])
Z([3,'search'])
Z([[7],[3,'searchIconStyle']])
Z([[2,'>'],[[6],[[7],[3,'range']],[3,'length']],[1,0]])
Z([[7],[3,'keyword']])
Z([[7],[3,'useCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_14);return __WXML_GLOBAL__.ops_cached.$gwx64_14
}
function gz$gwx64_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_15)return __WXML_GLOBAL__.ops_cached.$gwx64_15
__WXML_GLOBAL__.ops_cached.$gwx64_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-feature-column van-hairline--top-bottom'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'showTitleAll']])
Z([3,'theme-feature-column__van-icon'])
Z([3,'arrow'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'showPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_15);return __WXML_GLOBAL__.ops_cached.$gwx64_15
}
function gz$gwx64_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_16)return __WXML_GLOBAL__.ops_cached.$gwx64_16
__WXML_GLOBAL__.ops_cached.$gwx64_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-feature-content van-hairline--top-bottom'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'showTitleAll']])
Z([3,'theme-feature-content__van-icon'])
Z([3,'arrow'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'showPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_16);return __WXML_GLOBAL__.ops_cached.$gwx64_16
}
function gz$gwx64_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_17)return __WXML_GLOBAL__.ops_cached.$gwx64_17
__WXML_GLOBAL__.ops_cached.$gwx64_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'coupons']],[[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]]])
Z([a,[3,'theme-feature-coupon '],[[2,'?:'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'componentData']],[3,'layout']]],[[2,'==='],[[6],[[7],[3,'componentData']],[3,'layout']],[1,4]]],[1,'swipe-coupon'],[1,'']]])
Z([3,'coupon_index'])
Z([3,'item'])
Z([[7],[3,'coupons']])
Z([3,'id'])
Z([[2,'?:'],[[7],[3,'isCrossStore']],[[4],[[5],[1,'mobile']]],[[4],[[5]]]])
Z([3,'onClickCoupon'])
Z([a,[3,'cap-coupon__item-container cap-coupon__item-container__style'],[[6],[[7],[3,'config']],[3,'couponStyle']],[3,' cap-coupon__item-container__color'],[[6],[[7],[3,'config']],[3,'couponColor']]])
Z([[7],[3,'coupon_index']])
Z([a,z[3],z[9]])
Z([[2,'!'],[[7],[3,'isPlugin']]])
Z([[2,'?:'],[[7],[3,'isCrossStore']],[1,''],[1,'get_coupon']])
Z([a,[3,'cap-coupon '],[[2,'?:'],[[7],[3,'isCrossStore']],[1,'cross-store'],[1,'']],[3,' cap-coupon__style'],z[8][2],[3,' cap-coupon__color'],z[8][4],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[1,'cap-coupon__disabled'],[1,'']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'config']],[3,'couponStyle']],[1,1]],[[2,'=='],[[6],[[7],[3,'config']],[3,'couponStyle']],[1,2]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isRecevied']],[[2,'!'],[[7],[3,'isCrossStore']]]])
Z([3,'cap-coupon__left'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'config']],[3,'couponStyle']],[1,6]],[[2,'!'],[[7],[3,'isCrossStore']]]])
Z([[7],[3,'isCrossStore']])
Z([[2,'=='],[[6],[[7],[3,'config']],[3,'couponStyle']],[1,1]])
Z(z[19])
Z([3,'dialogCancel'])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'confirmButtonText']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'message']],[1,'']])
Z([[6],[[7],[3,'guideInfo']],[3,'display']])
Z([1,true])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'title']],[1,'']])
Z(z[25])
Z([3,'confirm-button'])
Z([3,'flex:1'])
Z([[4],[[5],[1,'mobile']]])
Z([3,'dialogConfirm'])
Z([3,'van-dialog__button'])
Z([3,'van-dialog__confirm confirm-button-class'])
Z([3,'border: none;color: #ee0a24;'])
Z([3,'large'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_17);return __WXML_GLOBAL__.ops_cached.$gwx64_17
}
function gz$gwx64_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_18)return __WXML_GLOBAL__.ops_cached.$gwx64_18
__WXML_GLOBAL__.ops_cached.$gwx64_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupList']],[3,'length']])
Z([[7],[3,'classWrap']])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'componentData']],[3,'templateType']],[1,0]],[[2,'>='],[[6],[[7],[3,'groupList']],[3,'length']],[1,1]],[[2,'>'],[[6],[[7],[3,'groupList']],[3,'length']],[1,1]]])
Z([[7],[3,'groupList']])
Z([3,'alias'])
Z([3,'setActiveTab'])
Z([[2,'?:'],[[2,'>='],[[6],[[7],[3,'groupList']],[3,'length']],[1,4]],[1,'edu-group-tab-tag edu-group-tab-tag-more'],[1,'edu-group-tab-tag']])
Z([[7],[3,'index']])
Z([a,[3,'background-color: '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentGroup']]],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'componentData']],[3,'templateType']],[1,1]],[1,'#fff'],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'componentData']],[3,'menuType']],[1,0]],[[7],[3,'themeColor']],[1,'']]],[1,'']],[3,'; border-width: '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentGroup']]],[[2,'!=='],[[6],[[7],[3,'componentData']],[3,'menuType']],[1,0]]],[1,0],[1,'']],[3,';  color: '],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'componentData']],[3,'templateType']],[1,1]],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentGroup']]]],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'componentData']],[3,'menuType']],[1,0]],[1,'#fff'],[[7],[3,'themeColor']]],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentGroup']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'componentData']],[3,'menuType']],[1,0]],[[2,'==='],[[6],[[7],[3,'componentData']],[3,'templateType']],[1,1]]]])
Z([[7],[3,'currentGroup']])
Z([[7],[3,'eduGoods']])
Z([[7],[3,'kdtId']])
Z([[4],[[5],[[5],[[5],[1,'onReachBottom']],[1,'onPullDownRefresh']],[1,'onPageScroll']]])
Z([[7],[3,'themeColor']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx64_18);return __WXML_GLOBAL__.ops_cached.$gwx64_18
}
function gz$gwx64_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_19)return __WXML_GLOBAL__.ops_cached.$gwx64_19
__WXML_GLOBAL__.ops_cached.$gwx64_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goodList']],[3,'length']])
Z([3,'theme-feature-knowledge-goods van-hairline--top-bottom'])
Z([[7],[3,'displayTitleBar']])
Z([3,'goToAllColumn'])
Z([3,'owlMiniProgram'])
Z([[7],[3,'showAllGoodsEntry']])
Z([3,'theme-feature-column__van-icon'])
Z([3,'arrow'])
Z([3,'margin-top: 2px;'])
Z([[7],[3,'goodList']])
Z([3,'id'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'course']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'listMode']],[1,4]],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,3]],[1,0]],[[2,'+'],[[7],[3,'classWrap']],[1,'-big']],[[2,'+'],[[7],[3,'classWrap']],[1,'-small']]],[[7],[3,'classWrap']]])
Z([[7],[3,'item']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'goodsFrom',[[6],[[7],[3,'item']],[3,'goodsFrom']]],[[8],'goodsPadding',[[7],[3,'goodsPadding']]]],[[8],'goodsRadius',[[7],[3,'goodsRadius']]]],[[8],'goodsStyle',[[7],[3,'goodsStyle']]]],[[8],'imgSize',[[7],[3,'imgSize']]]],[[8],'listMode',[[7],[3,'listMode']]]],[[8],'pageMargin',[[7],[3,'pageMargin']]]],[[8],'textAlign',[[7],[3,'textAlign']]]],[[8],'textStyle',[[7],[3,'textStyle']]]],[[8],'displayContent',[[6],[[7],[3,'item']],[3,'displayContent']]]])
Z([[7],[3,'index']])
Z([3,'course'])
Z([[7],[3,'themeColor']])
Z([[6],[[7],[3,'item']],[3,'sellPoint']])
Z([[6],[[7],[3,'item']],[3,'courseStartAt']])
Z([3,'knowledge-subtitle knowledge-timerange'])
Z([3,'time-range'])
Z([3,'#999'])
Z([3,'clock'])
Z([3,'knowledge-price-wrap'])
Z([3,'course-price'])
Z([[7],[3,'isGoodsCanBuy']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'buyStatus']],[[6],[[6],[[7],[3,'item']],[3,'buyStatus']],[3,'isVipDiscount']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'column']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'column'])
Z(z[17])
Z([3,'knowledge-title-wrap'])
Z([3,'title'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'buyStatus']],[[6],[[6],[[7],[3,'item']],[3,'buyStatus']],[3,'isGroupOn']]])
Z(z[24])
Z([3,'column-price'])
Z(z[26])
Z(z[27])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'content']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'content'])
Z(z[17])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[6],[[7],[3,'item']],[3,'columnTitle']])
Z(z[24])
Z([3,'content-price'])
Z(z[26])
Z(z[27])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'live']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'live'])
Z(z[17])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[6],[[7],[3,'item']],[3,'liveStartAt']])
Z([3,'knowledge-subtitle'])
Z([3,'live-time'])
Z([3,'#e5e5e5'])
Z(z[23])
Z([3,'margin-right: 4px'])
Z(z[24])
Z([3,'live-price'])
Z(z[26])
Z(z[27])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'classLive']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[62])
Z(z[17])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[23])
Z(z[72])
Z(z[24])
Z(z[74])
Z(z[26])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx64_19);return __WXML_GLOBAL__.ops_cached.$gwx64_19
}
function gz$gwx64_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_20)return __WXML_GLOBAL__.ops_cached.$gwx64_20
__WXML_GLOBAL__.ops_cached.$gwx64_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'itemIndex'])
Z([3,'item'])
Z([[7],[3,'items']])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([a,[3,'width: '],[[6],[[7],[3,'item']],[3,'showWidth']],[3,'px; height: '],[[6],[[7],[3,'item']],[3,'showHeight']],[3,'px;']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'item']],[3,'linkType']])
Z([[6],[[7],[3,'item']],[3,'path']])
Z([[6],[[7],[3,'item']],[3,'shortLink']])
Z([a,[3,'position: absolute; width: '],z[7][2],z[7][3],z[7][4],[3,'px; left: '],[[6],[[7],[3,'item']],[3,'showLeft']],[3,'px; top:'],[[6],[[7],[3,'item']],[3,'showTop']],[3,'px; margin:'],[[2,'/'],[[7],[3,'borderWidth']],[1,2]],z[7][5]])
Z([[6],[[7],[3,'item']],[3,'useShortLink']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_20);return __WXML_GLOBAL__.ops_cached.$gwx64_20
}
function gz$gwx64_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_21)return __WXML_GLOBAL__.ops_cached.$gwx64_21
__WXML_GLOBAL__.ops_cached.$gwx64_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bizName']])
Z([[7],[3,'componentIndex']])
Z([[7],[3,'componentLoggerType']])
Z([[7],[3,'goodsNumber']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'pageRandomNumber']])
Z([[7],[3,'titleConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_21);return __WXML_GLOBAL__.ops_cached.$gwx64_21
}
function gz$gwx64_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_22)return __WXML_GLOBAL__.ops_cached.$gwx64_22
__WXML_GLOBAL__.ops_cached.$gwx64_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleLoadMore'])
Z([[2,'||'],[[7],[3,'isSwipeLayout']],[[2,'!'],[[7],[3,'isAsync']]]])
Z([[2,'!'],[[7],[3,'needLoadMore']]])
Z([[7],[3,'loading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z(z[1])
Z([[6],[[7],[3,'goodsData']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'goodsData']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'componentData']],[3,'componentIndex']])
Z([[6],[[7],[3,'goodsData']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'goodsData']],[3,'cornerMarkType']])
Z([[7],[3,'exhibitionTag']])
Z([[7],[3,'extraData']])
Z([3,'c'])
Z([3,'d'])
Z([3,'b'])
Z([[6],[[7],[3,'goodsData']],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[6],[[7],[3,'goodsData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'goodsData']],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[2,'&&'],[[7],[3,'isShowMore']],[[2,'=='],[[6],[[7],[3,'goodsData']],[3,'goodsFrom']],[1,1]]])
Z([[6],[[7],[3,'goodsData']],[3,'layout']])
Z([[7],[3,'curGoodsList']])
Z([[7],[3,'moreUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openSwipePagination']],[[2,'!=='],[[6],[[7],[3,'curGoodsList']],[3,'length']],[1,0]]],[[2,'||'],[[7],[3,'needLoadMore']],[[2,'&&'],[[7],[3,'isFromGoodsList']],[[2,'!'],[[2,'!'],[[7],[3,'moreUrl']]]]]]])
Z([[6],[[7],[3,'goodsData']],[3,'pageMargin']])
Z([[6],[[7],[3,'goodsData']],[3,'showCornerMark']])
Z([[2,'=='],[[6],[[7],[3,'goodsData']],[3,'showCornerMarkVal']],[1,2]])
Z([[6],[[7],[3,'goodsData']],[3,'sizeType']])
Z([[2,'||'],[[7],[3,'curSkeletonNumber']],[[7],[3,'skeletonNumber']]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_22);return __WXML_GLOBAL__.ops_cached.$gwx64_22
}
function gz$gwx64_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_23)return __WXML_GLOBAL__.ops_cached.$gwx64_23
__WXML_GLOBAL__.ops_cached.$gwx64_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loaded']]])
Z([3,'24px'])
Z([[2,'!'],[[7],[3,'empty']]])
Z([3,'onClick'])
Z([3,'live'])
Z([3,'status'])
Z([[7],[3,'memberCount']])
Z([[7],[3,'startedAt']])
Z([[7],[3,'state']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_23);return __WXML_GLOBAL__.ops_cached.$gwx64_23
}
function gz$gwx64_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_24)return __WXML_GLOBAL__.ops_cached.$gwx64_24
__WXML_GLOBAL__.ops_cached.$gwx64_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'images']],[[6],[[7],[3,'images']],[3,'length']]])
Z([[7],[3,'backgroundColor']])
Z([3,'handleContactBack'])
Z([3,'handleImageClick'])
Z(z[3])
Z([[7],[3,'borderWidth']])
Z([[7],[3,'color']])
Z([[7],[3,'cornerType']])
Z([[7],[3,'count']])
Z([[7],[3,'extraData']])
Z([[7],[3,'imageStyle']])
Z([[7],[3,'images']])
Z([[2,'||'],[[7],[3,'indicator']],[1,1]])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'showMethod']])
Z([[7],[3,'size']])
Z([[2,'==='],[[7],[3,'slideSetting']],[1,'1']])
Z([[2,'==='],[[7],[3,'imageFillStyle']],[1,'1']])
Z([3,'dialogCancel'])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'confirmButtonText']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'message']],[1,'']])
Z([[6],[[7],[3,'guideInfo']],[3,'display']])
Z([1,true])
Z([[2,'||'],[[6],[[7],[3,'guideInfo']],[3,'title']],[1,'']])
Z(z[22])
Z([3,'confirm-button'])
Z([3,'flex:1'])
Z([[4],[[5],[1,'mobile']]])
Z([3,'dialogConfirm'])
Z([3,'van-dialog__button'])
Z([3,'van-dialog__confirm confirm-button-class'])
Z([3,'border: none;color: #ee0a24;'])
Z([3,'large'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_24);return __WXML_GLOBAL__.ops_cached.$gwx64_24
}
function gz$gwx64_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_25)return __WXML_GLOBAL__.ops_cached.$gwx64_25
__WXML_GLOBAL__.ops_cached.$gwx64_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_25);return __WXML_GLOBAL__.ops_cached.$gwx64_25
}
function gz$gwx64_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_26)return __WXML_GLOBAL__.ops_cached.$gwx64_26
__WXML_GLOBAL__.ops_cached.$gwx64_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'listIndex'])
Z([[7],[3,'links']])
Z([a,[[6],[[7],[3,'item']],[3,'linkUrl']],[3,'-'],[[7],[3,'listIndex']]])
Z([3,'c-link__link'])
Z(z[2][3])
Z(z[2][1])
Z([[6],[[7],[3,'item']],[3,'linkTitle']])
Z([3,'c-link__icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_26);return __WXML_GLOBAL__.ops_cached.$gwx64_26
}
function gz$gwx64_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_27)return __WXML_GLOBAL__.ops_cached.$gwx64_27
__WXML_GLOBAL__.ops_cached.$gwx64_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'list']],[3,'length']]]]])
Z([3,'theme-feature-live'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'showTitleAll']])
Z([3,'theme-feature-live__van-icon'])
Z([3,'arrow'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'showPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_27);return __WXML_GLOBAL__.ops_cached.$gwx64_27
}
function gz$gwx64_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_28)return __WXML_GLOBAL__.ops_cached.$gwx64_28
__WXML_GLOBAL__.ops_cached.$gwx64_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'general'])
Z(z[0])
Z([3,'member-tag-text'])
Z([3,'0.1'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_28);return __WXML_GLOBAL__.ops_cached.$gwx64_28
}
function gz$gwx64_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_29)return __WXML_GLOBAL__.ops_cached.$gwx64_29
__WXML_GLOBAL__.ops_cached.$gwx64_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleLoadMore'])
Z([3,'member-goods-wrapper'])
Z([[7],[3,'isSwipeLayout']])
Z([[2,'!'],[[7],[3,'needLoadMore']]])
Z([[7],[3,'loading']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsItemClick'])
Z(z[7])
Z(z[1])
Z([[6],[[7],[3,'goodsData']],[3,'borderRadiusType']])
Z([3,'member-goods'])
Z([[7],[3,'extraData']])
Z([3,'b'])
Z([3,'c'])
Z([[6],[[7],[3,'goodsData']],[3,'goodsMargin']])
Z(z[11])
Z([[6],[[7],[3,'goodsData']],[3,'imageFillStyle']])
Z([[7],[3,'infoData']])
Z([1,false])
Z([[6],[[7],[3,'goodsData']],[3,'size']])
Z([[7],[3,'curGoodsList']])
Z(z[19])
Z([[6],[[7],[3,'goodsData']],[3,'pageMargin']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showPriceLabel']])
Z(z[11])
Z([[6],[[7],[3,'goodsData']],[3,'sizeType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_29);return __WXML_GLOBAL__.ops_cached.$gwx64_29
}
function gz$gwx64_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_30)return __WXML_GLOBAL__.ops_cached.$gwx64_30
__WXML_GLOBAL__.ops_cached.$gwx64_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'theme-feature-member'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'showTitleAll']])
Z([3,'theme-feature-member__van-icon'])
Z([3,'arrow'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'alias']])
Z([[6],[[7],[3,'item']],[3,'count']])
Z([[6],[[7],[3,'item']],[3,'cover']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'isBought']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_free']],[1,1]])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'isVip']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'list']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([3,'true'])
Z([[6],[[7],[3,'item']],[3,'showPriceInfo']])
Z([[6],[[7],[3,'item']],[3,'subCount']])
Z([[6],[[7],[3,'item']],[3,'summary']])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_30);return __WXML_GLOBAL__.ops_cached.$gwx64_30
}
function gz$gwx64_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_31)return __WXML_GLOBAL__.ops_cached.$gwx64_31
__WXML_GLOBAL__.ops_cached.$gwx64_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'goodsItem']],[3,'hide']]])
Z([3,'handleGoodsItemClick'])
Z([a,[3,'goods-item-hook goods-item-hook-'],[[6],[[7],[3,'goodsItem']],[3,'_id']]])
Z([[7],[3,'layoutItemStyle']])
Z([a,[3,'goods-item '],[[2,'?:'],[[6],[[7],[3,'goodsItem']],[3,'show_rebate_price']],[1,'goods-item-height'],[1,'']]])
Z([[2,'&&'],[[7],[3,'inViewport']],[[6],[[7],[3,'goodsItem']],[3,'image_url']]])
Z([3,'goods-item-content-wp'])
Z([[7],[3,'showTitle']])
Z([[2,'&&'],[[7],[3,'showSubTitle']],[[6],[[7],[3,'goodsItem']],[3,'sub_title']]])
Z([[6],[[7],[3,'goodsItem']],[3,'tagsList']])
Z([[7],[3,'exhibitionTag']])
Z([[7],[3,'goodsItem']])
Z([[7],[3,'infoData']])
Z([3,'goods_info__wrap'])
Z([[7],[3,'showPrice']])
Z([[6],[[7],[3,'goodsItem']],[3,'price']])
Z([3,'general'])
Z([3,'goods-item__price'])
Z([[2,'&&'],[[7],[3,'showOriginPrice']],[[6],[[7],[3,'goodsItem']],[3,'origin']]])
Z([1,true])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'inViewport']],[[6],[[7],[3,'goodsItem']],[3,'alias']]],[[7],[3,'showBuyBtn']]])
Z([[6],[[7],[3,'goodsItem']],[3,'alias']])
Z([3,'handleGoodsBuy'])
Z([3,'handleUserAuthorizeChange'])
Z([3,'goods__btn-wrap'])
Z([3,'big'])
Z([[7],[3,'buttonText']])
Z([3,'goods-item__cart-wp'])
Z([3,'1'])
Z([[7],[3,'buyBtnType']])
Z([[6],[[7],[3,'goodsItem']],[3,'show_rebate_price']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_31);return __WXML_GLOBAL__.ops_cached.$gwx64_31
}
function gz$gwx64_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_32)return __WXML_GLOBAL__.ops_cached.$gwx64_32
__WXML_GLOBAL__.ops_cached.$gwx64_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-hook'])
Z([a,[3,'height: '],[[6],[[7],[3,'groupItem']],[3,'height']],[3,'px;']])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'idx'])
Z([3,'goodsItem'])
Z([[7],[3,'list']])
Z([3,'_id'])
Z([[6],[[7],[3,'goodsItem']],[3,'active']])
Z([3,'handleGoodsBuy'])
Z([3,'handleItemClick'])
Z([3,'loadItem'])
Z([3,'handleUserAuthorizeChange'])
Z([[6],[[7],[3,'goodsListConfig']],[3,'borderCircle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'buyBtnType']])
Z([[7],[3,'idx']])
Z([[7],[3,'goodsItem']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'goodsMargin']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'imageFillMode']])
Z([[7],[3,'infoData']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'layoutItemStyle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showBuyBtn']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'textWeight']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'group-empty'])
Z([[7],[3,'isEmpty']])
Z([1,true])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_32);return __WXML_GLOBAL__.ops_cached.$gwx64_32
}
function gz$gwx64_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_33)return __WXML_GLOBAL__.ops_cached.$gwx64_33
__WXML_GLOBAL__.ops_cached.$gwx64_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_33);return __WXML_GLOBAL__.ops_cached.$gwx64_33
}
function gz$gwx64_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_34)return __WXML_GLOBAL__.ops_cached.$gwx64_34
__WXML_GLOBAL__.ops_cached.$gwx64_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tag-list-left theme-tag-list-left'])
Z([3,'handleNavChange'])
Z([3,'handleNavScroll'])
Z([[7],[3,'tags']])
Z([[7],[3,'selectedGroup']])
Z([3,'handleGroupScroll'])
Z([3,'handleTouchStart'])
Z([3,'group-container'])
Z([[2,'+'],[1,'GROUP'],[[7],[3,'selectedTag']]])
Z([[7],[3,'canScrollView']])
Z([3,'navIndex'])
Z([3,'group'])
Z(z[3])
Z([3,'alias'])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z([3,'setItemHeight'])
Z([3,'handleUserAuthorizeChange'])
Z([[7],[3,'goodsListConfig']])
Z([[7],[3,'navIndex']])
Z([[7],[3,'group']])
Z([[7],[3,'infoData']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'offlineId']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_34);return __WXML_GLOBAL__.ops_cached.$gwx64_34
}
function gz$gwx64_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_35)return __WXML_GLOBAL__.ops_cached.$gwx64_35
__WXML_GLOBAL__.ops_cached.$gwx64_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'linkToMore'])
Z([3,'shopnote-common-bottom'])
Z([[2,'==='],[[7],[3,'bottomText']],[1,'查看更多']])
Z([3,'#969799'])
Z([3,'top:2px'])
Z([3,'arrow'])
Z([3,'12px'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_35);return __WXML_GLOBAL__.ops_cached.$gwx64_35
}
function gz$gwx64_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_36)return __WXML_GLOBAL__.ops_cached.$gwx64_36
__WXML_GLOBAL__.ops_cached.$gwx64_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-showcase-wrapper__content wrapper-'],[[6],[[7],[3,'infoData']],[3,'listType']]])
Z([3,'itemData'])
Z([[7],[3,'list']])
Z([3,'noteClick'])
Z([3,'cap-shopnote-layout__wrapper'])
Z([[7],[3,'itemData']])
Z([[7],[3,'index']])
Z([3,'shopnote-common-layout__container'])
Z([3,'wsc-img-list'])
Z([[2,'&&'],[[6],[[7],[3,'infoData']],[3,'showNoteTypeTag']],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'titlePosition']],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'infoData']],[3,'titlePosition']],[1,0]])
Z([3,'wsc-img-list__cover-top'])
Z([[6],[[7],[3,'infoData']],[3,'showNoteTypeTag']])
Z([3,'thumbClick'])
Z([[7],[3,'infoData']])
Z(z[5])
Z([3,'right'])
Z([3,'white'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'titlePosition']],[1,1]],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'titlePosition']],[1,3]]])
Z([3,'shopnote-common-layout__summary'])
Z([[2,'&&'],[[6],[[7],[3,'infoData']],[3,'showNoteTypeTag']],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'titlePosition']],[1,3]]])
Z(z[13])
Z(z[14])
Z(z[5])
Z([3,'shopnote-common-layout__thumb'])
Z([[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'needLoadMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_36);return __WXML_GLOBAL__.ops_cached.$gwx64_36
}
function gz$gwx64_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_37)return __WXML_GLOBAL__.ops_cached.$gwx64_37
__WXML_GLOBAL__.ops_cached.$gwx64_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'linkToMore'])
Z([3,'showcase-shopnote-title'])
Z([[7],[3,'showEnterShop']])
Z([3,'#969799'])
Z([3,'arrow'])
Z([3,'12px'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_37);return __WXML_GLOBAL__.ops_cached.$gwx64_37
}
function gz$gwx64_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_38)return __WXML_GLOBAL__.ops_cached.$gwx64_38
__WXML_GLOBAL__.ops_cached.$gwx64_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'itemData'])
Z([[7],[3,'list']])
Z([[7],[3,'index']])
Z([3,'noteClick'])
Z([a,[3,'shopnote-detail-list card-'],[[6],[[7],[3,'infoData']],[3,'noteStyle']],[3,' corner-'],[[6],[[7],[3,'infoData']],[3,'noteStyle']],[3,' border-'],[[6],[[7],[3,'infoData']],[3,'noteCornerStyle']]])
Z([[7],[3,'itemData']])
Z([3,'shopnote-detail-list__wrapper'])
Z([3,'shopnote-detail-list__wrapper-left'])
Z([[6],[[7],[3,'itemData']],[3,'title']])
Z([[7],[3,'thumbClick']])
Z([[7],[3,'infoData']])
Z(z[5])
Z([3,'left'])
Z([3,'shopnote-thumb__wrapper'])
Z([[6],[[7],[3,'infoData']],[3,'showNoteTypeTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_38);return __WXML_GLOBAL__.ops_cached.$gwx64_38
}
function gz$gwx64_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_39)return __WXML_GLOBAL__.ops_cached.$gwx64_39
__WXML_GLOBAL__.ops_cached.$gwx64_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'flatList'])
Z([[7],[3,'list']])
Z([[7],[3,'idx']])
Z([3,'itemData'])
Z([[7],[3,'flatList']])
Z([[7],[3,'index']])
Z([3,'noteClick'])
Z([3,'shopnote-list-hybrid-wrapper'])
Z([[7],[3,'itemData']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'wsc-img-list__cover-center'])
Z([[6],[[7],[3,'infoData']],[3,'showNoteTypeTag']])
Z([[7],[3,'infoData']])
Z(z[9])
Z([3,'right'])
Z([3,'white'])
Z([1,true])
Z([3,'shopnote-hybrid-small'])
Z([3,'thumbClick'])
Z(z[13])
Z(z[9])
Z([3,'left'])
Z([3,'shopnote-thumb__wrapper'])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx64_39);return __WXML_GLOBAL__.ops_cached.$gwx64_39
}
function gz$gwx64_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_40)return __WXML_GLOBAL__.ops_cached.$gwx64_40
__WXML_GLOBAL__.ops_cached.$gwx64_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'linkToMore'])
Z([3,'showcase-shopnote-morebutton'])
Z([3,'#969799'])
Z([3,'arrow'])
Z([3,'12px'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_40);return __WXML_GLOBAL__.ops_cached.$gwx64_40
}
function gz$gwx64_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_41)return __WXML_GLOBAL__.ops_cached.$gwx64_41
__WXML_GLOBAL__.ops_cached.$gwx64_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'showBrowseCount']],[[6],[[7],[3,'infoData']],[3,'showThumbsUpCount']]])
Z([a,[3,'shopnote-thumb-view wrapper-class shopnote-thumb-'],[[7],[3,'layoutClass']]])
Z([[6],[[7],[3,'infoData']],[3,'showBrowseCount']])
Z([[6],[[7],[3,'infoData']],[3,'showThumbsUpCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_41);return __WXML_GLOBAL__.ops_cached.$gwx64_41
}
function gz$gwx64_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_42)return __WXML_GLOBAL__.ops_cached.$gwx64_42
__WXML_GLOBAL__.ops_cached.$gwx64_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-showcase-wrapper cap-showcase-wrapper-'],[[6],[[7],[3,'infoData']],[3,'listType']]])
Z([[6],[[7],[3,'infoData']],[3,'pageTitle']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSwipeLayout']]],[[6],[[7],[3,'infoData']],[3,'showEnterShop']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,0]],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,1]]],[[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,2]]])
Z([3,'refreshList'])
Z([[2,'||'],[[7],[3,'isSwipeLayout']],[[2,'!'],[[7],[3,'needLoadMore']]]])
Z([[7],[3,'loading']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isSwipeLayout']])
Z([[7],[3,'item']])
Z([[7],[3,'list']])
Z([[7],[3,'needLoadMore']])
Z([[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,3]])
Z(z[4])
Z([[2,'!'],[[7],[3,'needLoadMore']]])
Z(z[6])
Z(z[7])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,4]])
Z(z[4])
Z(z[14])
Z(z[6])
Z(z[7])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,5]])
Z(z[4])
Z(z[14])
Z(z[6])
Z([3,'waterfallRow'])
Z([[7],[3,'waterfallList']])
Z(z[7])
Z([[7],[3,'itemData']])
Z([[7],[3,'waterfallRow']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'infoData']],[3,'listType']],[1,2]],[[6],[[7],[3,'infoData']],[3,'showMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_42);return __WXML_GLOBAL__.ops_cached.$gwx64_42
}
function gz$gwx64_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_43)return __WXML_GLOBAL__.ops_cached.$gwx64_43
__WXML_GLOBAL__.ops_cached.$gwx64_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'curData']],[3,'bgColor']])
Z([[6],[[7],[3,'curData']],[3,'color']])
Z([3,'https://img01.yzcdn.cn/weapp/wsc/VbYAZn.png'])
Z([1,true])
Z([1,40])
Z([[6],[[7],[3,'curData']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_43);return __WXML_GLOBAL__.ops_cached.$gwx64_43
}
function gz$gwx64_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_44)return __WXML_GLOBAL__.ops_cached.$gwx64_44
__WXML_GLOBAL__.ops_cached.$gwx64_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canIUse']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_44);return __WXML_GLOBAL__.ops_cached.$gwx64_44
}
function gz$gwx64_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_45)return __WXML_GLOBAL__.ops_cached.$gwx64_45
__WXML_GLOBAL__.ops_cached.$gwx64_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-offline-shop-info__container'])
Z([[6],[[7],[3,'itemData']],[3,'name']])
Z(z[1])
Z([3,'cap-offline-shop-info__body'])
Z([3,'callShop'])
Z([3,'cap-offline-shop-info__tel'])
Z([3,'cap-offline-shop-info__tel-icon'])
Z([3,'phone'])
Z([3,'16px'])
Z([3,'handleOpenLocation'])
Z([3,'cap-offline-shop-info__address'])
Z([3,'cap-offline-shop-info__info-icon'])
Z([3,'location-o'])
Z(z[8])
Z([3,'cap-offline-shop-info__address-arrow'])
Z([3,'arrow'])
Z(z[8])
Z(z[11])
Z([3,'clock-o'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx64_45);return __WXML_GLOBAL__.ops_cached.$gwx64_45
}
function gz$gwx64_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_46)return __WXML_GLOBAL__.ops_cached.$gwx64_46
__WXML_GLOBAL__.ops_cached.$gwx64_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,0]])
Z([1,true])
Z([3,'handleChange'])
Z([3,'#ff4444'])
Z([[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,1]])
Z([a,[3,'height:'],[[7],[3,'swipeHeight']],[3,'rpx']])
Z([3,'item'])
Z([[7],[3,'images']])
Z([3,'unique'])
Z([3,'handleClick'])
Z([[7],[3,'index']])
Z([3,'position: absolute;'])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_46);return __WXML_GLOBAL__.ops_cached.$gwx64_46
}
function gz$gwx64_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_47)return __WXML_GLOBAL__.ops_cached.$gwx64_47
__WXML_GLOBAL__.ops_cached.$gwx64_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showSkuAfterPrice']]])
Z([a,[3,'cap-goods-info__bottom cap-goods-info__bottom-'],[[7],[3,'layout']]])
Z([3,'cap-goods-info__price'])
Z([3,'cap-goods-info__price-wrap'])
Z([3,'cap-goods-info__symbol'])
Z([3,'main-bg'])
Z([3,'cap-goods-info__yuan'])
Z(z[5])
Z([3,'cap-goods-info__cent'])
Z(z[5])
Z([[7],[3,'showSkuAfterPrice']])
Z([[6],[[7],[3,'infoData']],[3,'showBuyBtn']])
Z([[6],[[7],[3,'goodsInfo']],[3,'alias']])
Z([3,'handleGoodsBuyClick'])
Z([3,'buy-button'])
Z([[7],[3,'buttonSize']])
Z([[7],[3,'buttonText']])
Z([[7],[3,'extraData']])
Z(z[14])
Z([1,false])
Z([1,3])
Z([[7],[3,'buttonType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_47);return __WXML_GLOBAL__.ops_cached.$gwx64_47
}
function gz$gwx64_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_48)return __WXML_GLOBAL__.ops_cached.$gwx64_48
__WXML_GLOBAL__.ops_cached.$gwx64_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_48);return __WXML_GLOBAL__.ops_cached.$gwx64_48
}
function gz$gwx64_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_49)return __WXML_GLOBAL__.ops_cached.$gwx64_49
__WXML_GLOBAL__.ops_cached.$gwx64_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoaded']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z(z[2])
Z([3,'b'])
Z([3,'c'])
Z([3,'cap-goods-layout'])
Z([[6],[[7],[3,'periodbuyData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'periodbuyData']],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[6],[[7],[3,'periodbuyData']],[3,'isShowViewMore']])
Z([[6],[[7],[3,'periodbuyData']],[3,'layout']])
Z([[6],[[7],[3,'periodbuyData']],[3,'goodsList']])
Z([3,'/packages/ump/periodbuy-list/index'])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx64_49);return __WXML_GLOBAL__.ops_cached.$gwx64_49
}
function gz$gwx64_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_50)return __WXML_GLOBAL__.ops_cached.$gwx64_50
__WXML_GLOBAL__.ops_cached.$gwx64_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showcase-goods'])
Z([[2,'&&'],[[7],[3,'goodsList']],[[6],[[7],[3,'goodsList']],[3,'length']]])
Z([[7],[3,'appId']])
Z([3,'handleBuyBtnClick'])
Z(z[3])
Z([[2,'||'],[[6],[[7],[3,'config']],[3,'buttonText']],[1,'兑换']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'config']],[3,'layout']],[1,1]],[1,10],[1,8]])
Z([[6],[[7],[3,'config']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'config']],[3,'cornerMarkType']])
Z([[6],[[7],[3,'config']],[3,'imageFillStyle']])
Z([1,1])
Z([[6],[[7],[3,'config']],[3,'layout']])
Z([[7],[3,'goodsList']])
Z([1,3])
Z([[6],[[7],[3,'config']],[3,'showBuyButton']])
Z([[7],[3,'showCornerMark']])
Z([[6],[[7],[3,'config']],[3,'showPrice']])
Z([[6],[[7],[3,'config']],[3,'showSubTitle']])
Z([1,true])
Z([1,6])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'showAllBtn']],[[6],[[7],[3,'goodsList']],[3,'length']]])
Z([3,'handleViewAllClick'])
Z([3,'view-more-text'])
Z([3,'arrow'])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx64_50);return __WXML_GLOBAL__.ops_cached.$gwx64_50
}
function gz$gwx64_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_51)return __WXML_GLOBAL__.ops_cached.$gwx64_51
__WXML_GLOBAL__.ops_cached.$gwx64_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_51);return __WXML_GLOBAL__.ops_cached.$gwx64_51
}
function gz$gwx64_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_52)return __WXML_GLOBAL__.ops_cached.$gwx64_52
__WXML_GLOBAL__.ops_cached.$gwx64_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSearchComponent']])
Z([3,'search_handleScanIconClick'])
Z([3,'search_handleSwipeChange'])
Z([3,'search_handleSearchBarTap'])
Z([[7],[3,'borderMethodStyle']])
Z([[7],[3,'borderStyleColor']])
Z([[7],[3,'borderStyleHeight']])
Z([3,'component-search'])
Z([[7],[3,'hotSearchKeys']])
Z([[7],[3,'positionShowMethod']])
Z([[7],[3,'positionType']])
Z([1,2000])
Z([[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,1]]])
Z([[7],[3,'searchBg']])
Z([[7],[3,'showScan']])
Z([[7],[3,'textAlignMethod']])
Z([[7],[3,'textColor']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_52);return __WXML_GLOBAL__.ops_cached.$gwx64_52
}
function gz$gwx64_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_53)return __WXML_GLOBAL__.ops_cached.$gwx64_53
__WXML_GLOBAL__.ops_cached.$gwx64_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-social-fans'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'config']],[3,'subType']],[[6],[[7],[3,'SUB_TYPE']],[3,'group']]],[[2,'!'],[[7],[3,'isJumpH5']]]])
Z([3,'onContactBack'])
Z([[2,'||'],[[6],[[7],[3,'extraData']],[3,'businessId']],[1,'']])
Z([3,'cap-social-fans__button'])
Z([3,'contact'])
Z([[7],[3,'msgImg']])
Z([[7],[3,'messagePath']])
Z([[7],[3,'emptyTitle']])
Z([[2,'||'],[[6],[[7],[3,'extraData']],[3,'sourceParam']],[1,'']])
Z([1,true])
Z([[9],[[8],'config',[[7],[3,'config']]],[[8],'LOGO_TYPE',[[7],[3,'LOGO_TYPE']]]])
Z([3,'socialFansGroup'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'config']],[3,'subType']],[[6],[[7],[3,'SUB_TYPE']],[3,'group']]],[[7],[3,'isJumpH5']]])
Z([3,'handleButtonClick'])
Z(z[4])
Z(z[11])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'isWeappSupport']],[[7],[3,'canUseOfficialAccount']]])
Z([3,'handleOfficialAccountLoadError'])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'isWeappContactSupport']],[[7],[3,'publicNumberPath']]])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'isWeappContactSupport']],[[2,'!'],[[7],[3,'publicNumberPath']]]])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx64_53);return __WXML_GLOBAL__.ops_cached.$gwx64_53
}
function gz$gwx64_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_54)return __WXML_GLOBAL__.ops_cached.$gwx64_54
__WXML_GLOBAL__.ops_cached.$gwx64_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'linkStore'])
Z([3,'c-store'])
Z([3,'c-store__main'])
Z([3,'c-store__icon'])
Z([3,'shop-o'])
Z([3,'18px'])
Z([[6],[[7],[3,'itemData']],[3,'tag']])
Z([3,'c-store__tag'])
Z([3,'danger'])
Z([3,'c-store__action-text'])
Z([[6],[[7],[3,'itemData']],[3,'actionText']])
Z([3,'c-store__arrow'])
Z([3,'arrow'])
Z([[6],[[7],[3,'itemData']],[3,'label']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_54);return __WXML_GLOBAL__.ops_cached.$gwx64_54
}
function gz$gwx64_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_55)return __WXML_GLOBAL__.ops_cached.$gwx64_55
__WXML_GLOBAL__.ops_cached.$gwx64_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'storeinfo__logo-and-text-container'])
Z([[9],[[8],'logoImg',[[7],[3,'logoImg']]],[[8],'storeStyle',[[7],[3,'storeStyle']]]])
Z([3,'storeinfo__logo-img'])
Z([[9],[[8],'storeName',[[7],[3,'storeName']]],[[8],'storeNameClass',[[7],[3,'storeNameClass']]]])
Z([3,'storeinfo__store-name'])
Z([[2,'=='],[[7],[3,'storeStyle']],[1,'0']])
Z([[9],[[8],'promotionType',[[7],[3,'promotionType']]],[[8],'promotionDesc',[[7],[3,'promotionDesc']]]])
Z([3,'storeinfo__activity-info'])
Z([[2,'!='],[[7],[3,'storeStyle']],[1,'0']])
Z([[9],[[9],[[8],'goodsTotal',[[7],[3,'goodsTotal']]],[[8],'goodsNew',[[7],[3,'goodsNew']]]],[[8],'storeStyle',[[7],[3,'storeStyle']]]])
Z([3,'storeinfo__goods-info'])
Z([[2,'=='],[[7],[3,'storeStyle']],[1,'4']])
Z(z[2])
Z(z[4])
Z(z[7])
Z([[7],[3,'promotionDesc']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx64_55);return __WXML_GLOBAL__.ops_cached.$gwx64_55
}
function gz$gwx64_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_56)return __WXML_GLOBAL__.ops_cached.$gwx64_56
__WXML_GLOBAL__.ops_cached.$gwx64_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeTab']])
Z([3,'handleGoodsBuy'])
Z([3,'tabChange'])
Z([[7],[3,'extra']])
Z([3,'b'])
Z([[7],[3,'goodsListConfig']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'tabs']])
Z([[7],[3,'tags']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_56);return __WXML_GLOBAL__.ops_cached.$gwx64_56
}
function gz$gwx64_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_57)return __WXML_GLOBAL__.ops_cached.$gwx64_57
__WXML_GLOBAL__.ops_cached.$gwx64_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'fetchGoodsByAlias'])
Z([[7],[3,'isSwipeLayout']])
Z([[7],[3,'loaded']])
Z([[7],[3,'loading']])
Z([[6],[[7],[3,'extraData']],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z(z[1])
Z([[6],[[7],[3,'goodsListConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'buyButtonType']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'cornerMarkType']])
Z([[6],[[7],[3,'extraData']],[3,'extraData']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'goodsMargin']])
Z([[2,'+'],[1,'cap-tab-list-'],[[6],[[7],[3,'tagItem']],[3,'alias']]])
Z([[6],[[7],[3,'goodsListConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'extraData']],[3,'isPlugin']])
Z([1,false])
Z([[6],[[7],[3,'goodsListConfig']],[3,'layout']])
Z([[7],[3,'goodsList']])
Z([[7],[3,'moreUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[6],[[7],[3,'goodsList']],[3,'length']]],[[2,'!'],[[7],[3,'loaded']]]])
Z([[6],[[7],[3,'goodsListConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showCornerMark']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showSubTitle']])
Z([[7],[3,'showTags']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'goodsListConfig']],[3,'textStyleType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_57);return __WXML_GLOBAL__.ops_cached.$gwx64_57
}
function gz$gwx64_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_58)return __WXML_GLOBAL__.ops_cached.$gwx64_58
__WXML_GLOBAL__.ops_cached.$gwx64_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-text '],[[7],[3,'linkTextClass']]])
Z([[2,'?:'],[[7],[3,'bgColor']],[[2,'+'],[1,'background: '],[[7],[3,'bgColor']]],[1,'']])
Z([[7],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'cap-text__content'])
Z([[7],[3,'linkTextStyle']])
Z([[7],[3,'extraData']])
Z([[7],[3,'linkType']])
Z([[7],[3,'path']])
Z([[7],[3,'shortLink']])
Z([[7],[3,'useShortLink']])
Z([[7],[3,'hasLink']])
Z([3,'cap-text__icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_58);return __WXML_GLOBAL__.ops_cached.$gwx64_58
}
function gz$gwx64_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_59)return __WXML_GLOBAL__.ops_cached.$gwx64_59
__WXML_GLOBAL__.ops_cached.$gwx64_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[6],[[7],[3,'link']],[3,'appId']]])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[1,'handleContactBack']])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[1,'handleNavigate']])
Z([3,'cap-title-text'])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'bgColor']]],[1,' !important']]])
Z([[7],[3,'extraData']])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[6],[[7],[3,'link']],[3,'linkType']]])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[6],[[7],[3,'link']],[3,'path']]])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[6],[[7],[3,'link']],[3,'shortLink']]])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[6],[[7],[3,'link']],[3,'useShortLink']]])
Z([[7],[3,'wrapClass']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isLink']],[[2,'!'],[[7],[3,'alignRight']]]],[[2,'!'],[[7],[3,'isWx']]]])
Z([a,[3,'cap-title-text__link '],[[2,'?:'],[[7],[3,'onlyLinkText']],[1,'cap-title-text__link--only-text'],[1,'']]])
Z([[7],[3,'linkHeightStyle']])
Z([[2,'&&'],[[7],[3,'showLinkText']],[[7],[3,'linkText']]])
Z([[7],[3,'showLinkArrow']])
Z([3,'cap-title-text__arrow'])
Z([3,'arrow'])
Z([3,'cap-title-text__content'])
Z([[7],[3,'title']])
Z([[7],[3,'showSub']])
Z([3,'cap-title-text__sub'])
Z([[7],[3,'isWx']])
Z([[7],[3,'wxDate']])
Z([[7],[3,'wxAuthor']])
Z([[7],[3,'wxLinkTitle']])
Z([[2,'=='],[[7],[3,'wxLinkType']],[1,0]])
Z([1,true])
Z([[6],[[7],[3,'wxLink']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'cap-title-text__wx-link'])
Z(z[5])
Z([[6],[[7],[3,'wxLink']],[3,'linkType']])
Z([[6],[[7],[3,'wxLink']],[3,'path']])
Z([[6],[[7],[3,'wxLink']],[3,'shortLink']])
Z([[6],[[7],[3,'wxLink']],[3,'useShortLink']])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx64_59);return __WXML_GLOBAL__.ops_cached.$gwx64_59
}
function gz$gwx64_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_60)return __WXML_GLOBAL__.ops_cached.$gwx64_60
__WXML_GLOBAL__.ops_cached.$gwx64_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-title '],[[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,1]],[1,'c-title--wx'],[1,'']],[3,' '],[[7],[3,'titleClass']]])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,0]],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'backgroundColor']]],[1,';']],[1,'']],[3,' text-align: '],[[7],[3,'showMethodStyle']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,0]],[[6],[[7],[3,'link']],[3,'title']]])
Z([[7],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'c-title__link'])
Z([3,'link'])
Z([[7],[3,'extraData']])
Z([[7],[3,'linkType']])
Z([[7],[3,'path']])
Z([[7],[3,'shortLink']])
Z([[7],[3,'useShortLink']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,0]],[[7],[3,'subTitle']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'||'],[[2,'||'],[[7],[3,'wxDate']],[[7],[3,'wxAuthor']]],[[6],[[7],[3,'weappLinkData']],[3,'title']]]])
Z([[6],[[7],[3,'weappLinkData']],[3,'isShow']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'wx'])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx64_60);return __WXML_GLOBAL__.ops_cached.$gwx64_60
}
function gz$gwx64_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_61)return __WXML_GLOBAL__.ops_cached.$gwx64_61
__WXML_GLOBAL__.ops_cached.$gwx64_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isComponentShow']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z(z[2])
Z([[6],[[7],[3,'itemData']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'itemData']],[3,'buttonText']])
Z([[6],[[7],[3,'itemData']],[3,'buyButtonType']])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'itemData']],[3,'goodsMargin']])
Z([[6],[[7],[3,'itemData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'itemData']],[3,'imageRatio']])
Z([[6],[[7],[3,'itemData']],[3,'isNew']])
Z([[6],[[7],[3,'itemData']],[3,'layout']])
Z([[6],[[7],[3,'itemData']],[3,'list']])
Z([[7],[3,'pageData']])
Z([[6],[[7],[3,'itemData']],[3,'pageMargin']])
Z([[7],[3,'pageRandomNumber']])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'redirectType']])
Z([[6],[[7],[3,'itemData']],[3,'showBuyButton']])
Z([[6],[[7],[3,'itemData']],[3,'showCountDown']])
Z([[6],[[7],[3,'itemData']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showStockNum']])
Z([[6],[[7],[3,'itemData']],[3,'showSubTitle']])
Z([[6],[[7],[3,'itemData']],[3,'showTitle']])
Z([[6],[[7],[3,'itemData']],[3,'sizeType']])
Z([[6],[[7],[3,'itemData']],[3,'textAlignType']])
Z([[6],[[7],[3,'itemData']],[3,'textStyleType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_61);return __WXML_GLOBAL__.ops_cached.$gwx64_61
}
function gz$gwx64_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_62)return __WXML_GLOBAL__.ops_cached.$gwx64_62
__WXML_GLOBAL__.ops_cached.$gwx64_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleLoad'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'itemData']],[3,'skipFetch']],[[7],[3,'disabled']]],[[2,'&&'],[[2,'&&'],[[7],[3,'isSwipe']],[[6],[[7],[3,'itemData']],[3,'list']]],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'list']],[3,'length']],[1,0]]]])
Z([[7],[3,'finished']])
Z([3,'cap-list'])
Z([[7],[3,'loading']])
Z([[7],[3,'appId']])
Z([3,'handleItemClick'])
Z(z[7])
Z(z[1])
Z([[6],[[7],[3,'itemData']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'itemData']],[3,'buttonText']])
Z([[6],[[7],[3,'itemData']],[3,'buyButtonType']])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'itemData']],[3,'goodsMargin']])
Z([3,'cap-groupon'])
Z([[6],[[7],[3,'itemData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'itemData']],[3,'imageRatio']])
Z([[6],[[7],[3,'itemData']],[3,'layout']])
Z([[6],[[7],[3,'itemData']],[3,'list']])
Z([[6],[[7],[3,'itemData']],[3,'moreUrl']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'list']],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'list']],[3,'length']],[1,0]]],[[2,'||'],[[2,'!'],[[7],[3,'finished']]],[[6],[[7],[3,'itemData']],[3,'showMoreButton']]]])
Z([[7],[3,'pageData']])
Z([[6],[[7],[3,'itemData']],[3,'pageMargin']])
Z([[7],[3,'pageRandomNumber']])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'redirectType']])
Z([[6],[[7],[3,'itemData']],[3,'showBuyButton']])
Z([[6],[[7],[3,'itemData']],[3,'showCountDown']])
Z([[6],[[7],[3,'itemData']],[3,'showGrouponNum']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'finished']],[[6],[[7],[3,'itemData']],[3,'showMoreButton']]],[[6],[[7],[3,'itemData']],[3,'list']]],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'list']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'isSwipe']]]])
Z([[6],[[7],[3,'itemData']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showSubTitle']])
Z([[6],[[7],[3,'itemData']],[3,'showTitle']])
Z([[6],[[7],[3,'itemData']],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
Z([[6],[[7],[3,'itemData']],[3,'textAlignType']])
Z([[6],[[7],[3,'itemData']],[3,'textStyleType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_62);return __WXML_GLOBAL__.ops_cached.$gwx64_62
}
function gz$gwx64_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_63)return __WXML_GLOBAL__.ops_cached.$gwx64_63
__WXML_GLOBAL__.ops_cached.$gwx64_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleLoadMore'])
Z([[7],[3,'isSwipeLayout']])
Z([[2,'!'],[[7],[3,'needLoadMore']]])
Z([[7],[3,'isLoading']])
Z([[7],[3,'isComponentShow']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z(z[6])
Z(z[0])
Z([[6],[[7],[3,'itemData']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'itemData']],[3,'buttonText']])
Z([[6],[[7],[3,'itemData']],[3,'buyButtonType']])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'itemData']],[3,'goodsMargin']])
Z([3,'cap-seckill'])
Z([[6],[[7],[3,'itemData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'itemData']],[3,'imageRatio']])
Z([[6],[[7],[3,'itemData']],[3,'layout']])
Z([[6],[[7],[3,'itemData']],[3,'goodsList']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[2,'!=='],[[6],[[6],[[7],[3,'itemData']],[3,'goodsList']],[3,'length']],[1,0]]],[[7],[3,'needLoadMore']]])
Z([[7],[3,'pageData']])
Z([[6],[[7],[3,'itemData']],[3,'pageMargin']])
Z([[7],[3,'pageRandomNumber']])
Z([[7],[3,'redirectType']])
Z([[6],[[7],[3,'itemData']],[3,'showBuyButton']])
Z([[6],[[7],[3,'itemData']],[3,'showCountDown']])
Z([[6],[[7],[3,'itemData']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showPrice']])
Z([[6],[[7],[3,'itemData']],[3,'showStockNum']])
Z([[6],[[7],[3,'itemData']],[3,'showSubTitle']])
Z([[6],[[7],[3,'itemData']],[3,'showTitle']])
Z([[6],[[7],[3,'itemData']],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
Z([[6],[[7],[3,'itemData']],[3,'textAlignType']])
Z([[6],[[7],[3,'itemData']],[3,'textStyleType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_63);return __WXML_GLOBAL__.ops_cached.$gwx64_63
}
function gz$gwx64_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_64)return __WXML_GLOBAL__.ops_cached.$gwx64_64
__WXML_GLOBAL__.ops_cached.$gwx64_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCountdown']])
Z([3,'limited-discount__banner-countdown'])
Z([[7],[3,'controlled']])
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'countdownData']],[[6],[[6],[[7],[3,'pageData']],[[6],[[7],[3,'pageData']],[3,'countdownKey']]],[[7],[3,'countdown']]]])
Z(z[1])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'timeSeparator']])
Z([[7],[3,'countdownType']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_64);return __WXML_GLOBAL__.ops_cached.$gwx64_64
}
function gz$gwx64_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_65)return __WXML_GLOBAL__.ops_cached.$gwx64_65
__WXML_GLOBAL__.ops_cached.$gwx64_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'showTimeLimit']],[[6],[[7],[3,'infoData']],[3,'showStockNum']]])
Z([a,[3,'c-discount__expand '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'infoData']],[3,'showTimeLimit']],[[2,'=='],[[6],[[7],[3,'infoData']],[3,'processBarType']],[1,2]]],[1,'c-discount__expand--type2'],[1,'']]])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]])
Z([[6],[[7],[3,'infoData']],[3,'showTimeLimit']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'infoData']],[3,'processBarType']],[1,2]],[1,'vice-bg'],[1,'']])
Z([3,'main-bg'])
Z([3,'discount__bar'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'infoData']],[3,'processBarType']],[1,2]],[1,'border-width:1px;border-style:solid;border-radius: 100px;height: 16px;'],[1,'']])
Z([[6],[[7],[3,'goodsInfo']],[3,'isOlEduGoods']])
Z([3,'general'])
Z([3,'discount__bar-inner'])
Z([1,true])
Z([[2,'?:'],[[6],[[7],[3,'goodsInfo']],[3,'isOlEduGoods']],[1,180],[1,90]])
Z([a,[3,'width: '],[[2,'?:'],[[6],[[7],[3,'goodsInfo']],[3,'isOlEduGoods']],[1,100],[[6],[[7],[3,'goodsInfo']],[3,'salePercent']]],[3,'% ']])
Z(z[8])
Z([3,'discount__sales-info'])
Z([[6],[[7],[3,'infoData']],[3,'showStockNum']])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'isOlEduGoods']]])
Z(z[5])
Z([3,'discount__rest-num'])
Z(z[3])
Z(z[5])
Z([3,'display:inline;'])
Z(z[11])
Z([3,'width: 100%; height: 24px;'])
Z([3,'rect'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_65);return __WXML_GLOBAL__.ops_cached.$gwx64_65
}
function gz$gwx64_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_66)return __WXML_GLOBAL__.ops_cached.$gwx64_66
__WXML_GLOBAL__.ops_cached.$gwx64_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSwipeLayout']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'curGoodsList',[[7],[3,'curGoodsList']]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'isComponentShow',[[7],[3,'isComponentShow']]]],[[8],'showCountdownBanner',[[7],[3,'showCountdownBanner']]]],[[8],'appId',[[7],[3,'appId']]]],[[8],'itemData',[[7],[3,'itemData']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'pageUtils',[[7],[3,'pageUtils']]]],[[8],'isSwipeLayout',[[7],[3,'isSwipeLayout']]]],[[8],'loadFinished',[[7],[3,'loadFinished']]]])
Z([3,'limitdiscount'])
Z([1,true])
Z([3,'handleLoadMore'])
Z(z[0])
Z([[7],[3,'loadFinished']])
Z([[7],[3,'isLoading']])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[7],[3,'isComponentShow']])
Z([3,'c-limited-discount'])
Z([[2,'&&'],[[7],[3,'showCountdownBanner']],[[6],[[7],[3,'curGoodsList']],[3,'length']]])
Z([[6],[[7],[3,'curGoodsList']],[1,0]])
Z([[7],[3,'infoData']])
Z([[6],[[7],[3,'itemData']],[3,'layout']])
Z([[7],[3,'pageData']])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'appId']])
Z([3,'handleNavigate'])
Z(z[20])
Z(z[4])
Z([[6],[[7],[3,'itemData']],[3,'borderRadiusType']])
Z([[7],[3,'extraData']])
Z([3,'e'])
Z([3,'b'])
Z([3,'f'])
Z([3,'d'])
Z([[6],[[7],[3,'itemData']],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[6],[[7],[3,'itemData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'itemData']],[3,'imageRatio']])
Z(z[15])
Z(z[16])
Z([[7],[3,'curGoodsList']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[2,'!=='],[[6],[[7],[3,'curGoodsList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'loadFinished']]]])
Z(z[17])
Z([[6],[[7],[3,'itemData']],[3,'pageMargin']])
Z(z[18])
Z([[7],[3,'redirectType']])
Z([3,'true'])
Z([[6],[[7],[3,'itemData']],[3,'sizeType']])
Z([[2,'?:'],[[7],[3,'loadFinished']],[1,0],[[7],[3,'skeletonDefaultNumber']]])
Z([[2,'/'],[[6],[[6],[[7],[3,'itemData']],[3,'goods']],[3,'length']],[1,10]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_66);return __WXML_GLOBAL__.ops_cached.$gwx64_66
}
function gz$gwx64_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_67)return __WXML_GLOBAL__.ops_cached.$gwx64_67
__WXML_GLOBAL__.ops_cached.$gwx64_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'th_vw-cash'])
Z([[7],[3,'activityDesc']])
Z([3,'handleBuyButtonClick'])
Z([3,'van-button'])
Z([3,'small'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_67);return __WXML_GLOBAL__.ops_cached.$gwx64_67
}
function gz$gwx64_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_68)return __WXML_GLOBAL__.ops_cached.$gwx64_68
__WXML_GLOBAL__.ops_cached.$gwx64_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleEnded'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([[7],[3,'coverUrl']])
Z([[7],[3,'customUrl']])
Z([[7],[3,'kdtId']])
Z([3,'true'])
Z([3,'oDpvq0LNzwhMGfiNRbq-NthY5oUo'])
Z([[7],[3,'pagePadding']])
Z([[7],[3,'progressBar']])
Z([[7],[3,'sourceFrom']])
Z([3,'width:100%'])
Z([[7],[3,'videoChamfer']])
Z([[7],[3,'videoId']])
Z([[7],[3,'videoKdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_68);return __WXML_GLOBAL__.ops_cached.$gwx64_68
}
function gz$gwx64_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_69)return __WXML_GLOBAL__.ops_cached.$gwx64_69
__WXML_GLOBAL__.ops_cached.$gwx64_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_69);return __WXML_GLOBAL__.ops_cached.$gwx64_69
}
function gz$gwx64_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_70)return __WXML_GLOBAL__.ops_cached.$gwx64_70
__WXML_GLOBAL__.ops_cached.$gwx64_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc-wxvideo'])
Z([[7],[3,'isLiving']])
Z([3,'handleToLive'])
Z([1,true])
Z([[7],[3,'liveInfo']])
Z([[7],[3,'componentData']])
Z([[7],[3,'hasNotice']])
Z([[7],[3,'bannerId']])
Z([[7],[3,'liveNoticeInfo']])
Z(z[5])
Z([[7],[3,'themeColors']])
Z(z[4])
Z(z[2])
Z([1,false])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx64_70);return __WXML_GLOBAL__.ops_cached.$gwx64_70
}
function gz$gwx64_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_71)return __WXML_GLOBAL__.ops_cached.$gwx64_71
__WXML_GLOBAL__.ops_cached.$gwx64_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_71);return __WXML_GLOBAL__.ops_cached.$gwx64_71
}
function gz$gwx64_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_72)return __WXML_GLOBAL__.ops_cached.$gwx64_72
__WXML_GLOBAL__.ops_cached.$gwx64_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_72);return __WXML_GLOBAL__.ops_cached.$gwx64_72
}
function gz$gwx64_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_73)return __WXML_GLOBAL__.ops_cached.$gwx64_73
__WXML_GLOBAL__.ops_cached.$gwx64_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_73);return __WXML_GLOBAL__.ops_cached.$gwx64_73
}
__WXML_GLOBAL__.ops_set.$gwx64=z;
__WXML_GLOBAL__.ops_init.$gwx64=true;
var nv_require=function(){var nnm={"p_./packages/async-usecenter/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/async-usecenter/@vant/weapp/dist/button/index.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/async-usecenter/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/async-usecenter/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

var x=['./packages/async-usecenter/@vant/weapp/dist/button/index.wxml','./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml','./packages/async-usecenter/common/components/loadmore/index.wxml','./packages/async-usecenter/common/components/theme-view/index.wxml','./packages/async-usecenter/components/external-sku/index.wxml','./packages/async-usecenter/components/form-button/index.wxml','./packages/async-usecenter/components/guang/live-status/index.wxml','./packages/async-usecenter/components/recommend-goods/index.wxml','./packages/async-usecenter/components/recommend/components/ump-tags/index.wxml','./packages/async-usecenter/components/recommend/index.wxml','./packages/async-usecenter/components/showcase/audio/index.wxml','./packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml','./packages/async-usecenter/components/showcase/captain-components/image/index.wxml','./packages/async-usecenter/components/showcase/captain-components/search/index.wxml','./packages/async-usecenter/components/showcase/column/index.wxml','./packages/async-usecenter/components/showcase/content/index.wxml','./packages/async-usecenter/components/showcase/coupon/index.wxml','./packages/async-usecenter/components/showcase/course-group/index.wxml','./packages/async-usecenter/components/showcase/course/index.wxml','./packages/async-usecenter/components/showcase/cube/index.wxml','./packages/async-usecenter/components/showcase/goods-recommend/index.wxml','./packages/async-usecenter/components/showcase/goods/index.wxml','./packages/async-usecenter/components/showcase/guang-live/index.wxml','./packages/async-usecenter/components/showcase/image/index.wxml','./packages/async-usecenter/components/showcase/line/index.wxml','./packages/async-usecenter/components/showcase/link/index.wxml','./packages/async-usecenter/components/showcase/live/index.wxml','./packages/async-usecenter/components/showcase/member-goods/components/price-label/index.wxml','./packages/async-usecenter/components/showcase/member-goods/index.wxml','./packages/async-usecenter/components/showcase/member/index.wxml','./packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.wxml','./packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.wxml','./packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.wxml','./packages/async-usecenter/components/showcase/new-tag-list-left/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.wxml','./packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.wxml','./packages/async-usecenter/components/showcase/note-card/index.wxml','./packages/async-usecenter/components/showcase/notice/index.wxml','./packages/async-usecenter/components/showcase/official-account/index.wxml','./packages/async-usecenter/components/showcase/offline-shop-info/index.wxml','./packages/async-usecenter/components/showcase/oriented-poster/index.wxml','./packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml','./packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml','./packages/async-usecenter/components/showcase/period-buy/index.wxml','./packages/async-usecenter/components/showcase/points-goods/index.wxml','./packages/async-usecenter/components/showcase/rich-text/index.wxml','./packages/async-usecenter/components/showcase/search/index.wxml','./packages/async-usecenter/components/showcase/social-fans/index.wxml','./packages/async-usecenter/components/showcase/store/index.wxml','./packages/async-usecenter/components/showcase/storeinfo/index.wxml','./packages/async-usecenter/components/showcase/tag-list-top/index.wxml','./packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.wxml','./packages/async-usecenter/components/showcase/text/index.wxml','./packages/async-usecenter/components/showcase/title-text/index.wxml','./packages/async-usecenter/components/showcase/title/index.wxml','./packages/async-usecenter/components/showcase/ump-bargain/index.wxml','./packages/async-usecenter/components/showcase/ump-groupon/index.wxml','./packages/async-usecenter/components/showcase/ump-seckill/index.wxml','./packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.wxml','./packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.wxml','./packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml','./packages/async-usecenter/components/showcase/unicashier/index.wxml','./packages/async-usecenter/components/showcase/video-plugin/index.wxml','./packages/async-usecenter/components/showcase/white/index.wxml','./packages/async-usecenter/components/showcase/wxvideo-live/index.wxml','./packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.wxml','./packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.wxml','./packages/async-usecenter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_1()
var oB=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
else{xC.wxVkey=2
var cF=_v()
_(xC,cF)
if(_oz(z,33,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(cF,hG)
}
var oH=_n('slot')
_(xC,oH)
cF.wxXCkey=1
cF.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx64_2()
var oJ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aL=_n('slot')
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,2,e,s,gg)){lK.wxVkey=1
var tM=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(lK,tM)
}
lK.wxXCkey=1
lK.wxXCkey=3
_(r,oJ)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx64_3()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,1,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'a',['size',2,'textSize',1],[],e,s,gg)
_(oP,xQ)
}
else if(_oz(z,4,e,s,gg)){oP.wxVkey=2
}
oP.wxXCkey=1
oP.wxXCkey=3
_(r,bO)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx64_4()
var fS=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hU=_n('slot')
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,2,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(r,fS)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx64_5()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'a',['bind:close',1,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(cW,oX)
}
cW.wxXCkey=1
cW.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx64_6()
var aZ=_mz(z,'form',['bindsubmit',0,'class',1,'reportSubmit',1],[],e,s,gg)
var t1=_n('slot')
_(aZ,t1)
_(r,aZ)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx64_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx64_8()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_mz(z,'a',['bind:afterload',1,'bizName',1,'customRecommendName',2,'goodsNumber',3,'id',4,'loadMore',5],[],e,s,gg)
_(o4,x5)
}
o4.wxXCkey=1
o4.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx64_9()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',1,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,2,e,s,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_mz(z,'a',['color',4,'customClass',1,'key',2,'round',3,'textColor',4],[],lCB,oBB,gg)
_(aDB,eFB)
return aDB
}
o0.wxXCkey=4
_2z(z,3,cAB,e,s,gg,o0,'item','index','')
}
else{h9.wxVkey=2
}
h9.wxXCkey=1
h9.wxXCkey=3
_(f7,c8)
}
f7.wxXCkey=1
f7.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx64_10()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var oJB=_n('a')
_rz(z,oJB,'componentData',1,e,s,gg)
_(oHB,oJB)
}
var fKB=_n('slot')
_rz(z,fKB,'name',2,e,s,gg)
_(r,fKB)
var cLB=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var hMB=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'slot',39,e,s,gg)
var cOB=_n('slot')
_rz(z,cOB,'name',40,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
_(cLB,hMB)
_(r,cLB)
var xIB=_v()
_(r,xIB)
if(_oz(z,41,e,s,gg)){xIB.wxVkey=1
var oPB=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(xIB,oPB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
xIB.wxXCkey=3
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx64_11()
var aRB=_mz(z,'a',['audioStyle',0,'bind:btn-click',1,'bind:slider-drag',1,'bubble',2,'canPlay',3,'duration',4,'formatedDuration',5,'index',6,'isLoading',7,'loadingIcon',8,'logo',9,'loop',10,'playerImg',11,'reload',12,'src',13,'status',14,'title',15],[],e,s,gg)
_(r,aRB)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx64_12()
var eTB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xWB=_mz(z,'a',['alignLeft',2,'disabled',1,'inputClass',2,'inputStyle',3,'placeholder',4,'searchIconStyle',5,'searchStyle',6,'textColor',7],[],e,s,gg)
_(eTB,xWB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,10,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,11,e,s,gg)){oVB.wxVkey=1
var oXB=_mz(z,'b',['catchtap',12,'class',1,'color',2,'name',3],[],e,s,gg)
_(oVB,oXB)
}
bUB.wxXCkey=1
oVB.wxXCkey=1
oVB.wxXCkey=3
_(r,eTB)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["image-item-scroll"]=function(e,s,r,gg){
var z=gz$gwx64_13()
var b=x[12]+':image-item-scroll'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/captain-components/image/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,97,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["image-item-nav"]=function(e,s,r,gg){
var z=gz$gwx64_13()
var b=x[12]+':image-item-nav'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/captain-components/image/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,99,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["text-item-nav"]=function(e,s,r,gg){
var z=gz$gwx64_13()
var b=x[12]+':text-item-nav'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/captain-components/image/index.wxml"],"",1)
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
d_[x[12]]["image-item-swiper"]=function(e,s,r,gg){
var z=gz$gwx64_13()
var b=x[12]+':image-item-swiper'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/captain-components/image/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,102,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["image-item-top2end"]=function(e,s,r,gg){
var z=gz$gwx64_13()
var b=x[12]+':image-item-top2end'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/captain-components/image/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',104,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,106,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'b',['appId',110,'bind:contactback',1,'bind:navigate',2,'customStyle',3,'data-hotarea',4,'data-imgurl',5,'im',6,'linkType',7,'path',8,'shortLink',9,'style',10,'useShortLink',11],[],oH,hG,gg)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,108,cF,e,s,gg,fE,'hotarea','index','unique')
}
var oD=_v()
_(oB,oD)
if(_oz(z,122,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx64_13()
var cZB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,2,e,s,gg)){h1B.wxVkey=1
var c3B=_mz(z,'swiper',['autoplay',3,'bind:change',1,'circular',2,'class',3,'style',4],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_v()
_(e8B,o0B)
if(_oz(z,11,t7B,a6B,gg)){o0B.wxVkey=1
var xAC=_mz(z,'swiper-item',['bind:tap',12,'data-img-index',1,'style',2],[],t7B,a6B,gg)
var oBC=_v()
_(xAC,oBC)
var fCC=_oz(z,16,t7B,a6B,gg)
var cDC=_gd(x[12],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,15,t7B,a6B,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[12],1,889)
_(o0B,xAC)
}
else{o0B.wxVkey=2
var oFC=_mz(z,'button',['bind:contact',18,'businessId',1,'class',2,'openType',3,'sessionFrom',4],[],t7B,a6B,gg)
var cGC=_v()
_(oFC,cGC)
var oHC=_oz(z,24,t7B,a6B,gg)
var lIC=_gd(x[12],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,23,t7B,a6B,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[12],1,1323)
_(o0B,oFC)
}
o0B.wxXCkey=1
return e8B
}
o4B.wxXCkey=2
_2z(z,9,l5B,e,s,gg,o4B,'item','index','unique')
_(h1B,c3B)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,25,e,s,gg)){o2B.wxVkey=1
var tKC=_v()
_(o2B,tKC)
if(_oz(z,26,e,s,gg)){tKC.wxVkey=1
}
else if(_oz(z,27,e,s,gg)){tKC.wxVkey=2
var eLC=_mz(z,'a',['color',28,'customClass',1],[],e,s,gg)
_(tKC,eLC)
}
else if(_oz(z,30,e,s,gg)){tKC.wxVkey=3
}
tKC.wxXCkey=1
tKC.wxXCkey=3
}
o2B.wxXCkey=1
o2B.wxXCkey=3
}
else if(_oz(z,31,e,s,gg)){h1B.wxVkey=2
var bMC=_v()
_(h1B,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,36,oPC,xOC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'button',['bind:contact',37,'businessId',1,'class',2,'openType',3,'sessionFrom',4],[],oPC,xOC,gg)
var cUC=_v()
_(oTC,cUC)
var oVC=_oz(z,43,oPC,xOC,gg)
var lWC=_gd(x[12],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,42,oPC,xOC,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[12],1,2796)
_(hSC,oTC)
}
else{hSC.wxVkey=2
var tYC=_mz(z,'view',['bind:tap',45,'class',1,'data-img-index',2],[],oPC,xOC,gg)
var eZC=_v()
_(tYC,eZC)
var b1C=_oz(z,49,oPC,xOC,gg)
var o2C=_gd(x[12],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,48,oPC,xOC,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[12],1,3018)
_(hSC,tYC)
}
hSC.wxXCkey=1
return fQC
}
bMC.wxXCkey=2
_2z(z,34,oNC,e,s,gg,bMC,'item','index','unique')
}
else if(_oz(z,50,e,s,gg)){h1B.wxVkey=3
var o4C=_v()
_(h1B,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
if(_oz(z,55,h7C,c6C,gg)){o0C.wxVkey=1
var lAD=_mz(z,'button',['bind:contact',56,'businessId',1,'class',2,'openType',3,'sessionFrom',4],[],h7C,c6C,gg)
var aBD=_v()
_(lAD,aBD)
var tCD=_oz(z,62,h7C,c6C,gg)
var eDD=_gd(x[12],tCD,e_,d_)
if(eDD){
var bED=_1z(z,61,h7C,c6C,gg) || {}
var cur_globalf=gg.f
aBD.wxXCkey=3
eDD(bED,bED,aBD,gg)
gg.f=cur_globalf
}
else _w(tCD,x[12],1,3647)
_(o0C,lAD)
}
else{o0C.wxVkey=2
var oFD=_mz(z,'view',['bind:tap',64,'data-img-index',1],[],h7C,c6C,gg)
var xGD=_v()
_(oFD,xGD)
var oHD=_oz(z,67,h7C,c6C,gg)
var fID=_gd(x[12],oHD,e_,d_)
if(fID){
var cJD=_1z(z,66,h7C,c6C,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[12],1,3832)
_(o0C,oFD)
}
o0C.wxXCkey=1
return o8C
}
o4C.wxXCkey=2
_2z(z,53,f5C,e,s,gg,o4C,'item','index','unique')
}
else if(_oz(z,68,e,s,gg)){h1B.wxVkey=4
var hKD=_v()
_(h1B,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_v()
_(lOD,tQD)
if(_oz(z,73,oND,cMD,gg)){tQD.wxVkey=1
var eRD=_mz(z,'button',['bind:contact',74,'businessId',1,'class',2,'openType',3,'sessionFrom',4,'style',5],[],oND,cMD,gg)
var bSD=_v()
_(eRD,bSD)
var oTD=_oz(z,81,oND,cMD,gg)
var xUD=_gd(x[12],oTD,e_,d_)
if(xUD){
var oVD=_1z(z,80,oND,cMD,gg) || {}
var cur_globalf=gg.f
bSD.wxXCkey=3
xUD(oVD,oVD,bSD,gg)
gg.f=cur_globalf
}
else _w(oTD,x[12],1,4607)
_(tQD,eRD)
}
else{tQD.wxVkey=2
var fWD=_mz(z,'view',['bind:tap',83,'class',1,'data-img-index',2,'style',3],[],oND,cMD,gg)
var cXD=_v()
_(fWD,cXD)
var hYD=_oz(z,88,oND,cMD,gg)
var oZD=_gd(x[12],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,87,oND,cMD,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[12],1,4955)
_(tQD,fWD)
}
tQD.wxXCkey=1
return lOD
}
hKD.wxXCkey=2
_2z(z,71,oLD,e,s,gg,hKD,'item','index','unique')
}
else{h1B.wxVkey=5
var o2D=_v()
_(h1B,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_v()
_(e6D,o8D)
var x9D=_oz(z,95,t5D,a4D,gg)
var o0D=_gd(x[12],x9D,e_,d_)
if(o0D){
var fAE=_1z(z,94,t5D,a4D,gg) || {}
var cur_globalf=gg.f
o8D.wxXCkey=3
o0D(fAE,fAE,o8D,gg)
gg.f=cur_globalf
}
else _w(x9D,x[12],1,5235)
return e6D
}
o2D.wxXCkey=2
_2z(z,92,l3D,e,s,gg,o2D,'item','index','index')
}
h1B.wxXCkey=1
h1B.wxXCkey=3
_(r,cZB)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx64_14()
var hCE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cEE=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var aHE=_mz(z,'a',['class',4,'color',1,'name',2,'style',3],[],e,s,gg)
_(cEE,aHE)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,8,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,9,e,s,gg)){lGE.wxVkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,10,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(r,hCE)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx64_15()
var eJE=_n('view')
_rz(z,eJE,'class',0,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,1,e,s,gg)){bKE.wxVkey=1
var oLE=_v()
_(bKE,oLE)
if(_oz(z,2,e,s,gg)){oLE.wxVkey=1
var xME=_mz(z,'b',['customClass',3,'name',1],[],e,s,gg)
_(oLE,xME)
}
oLE.wxXCkey=1
oLE.wxXCkey=3
}
var oNE=_v()
_(eJE,oNE)
var fOE=function(hQE,cPE,oRE,gg){
var oTE=_mz(z,'a',['column',7,'showPriceInfo',1],[],hQE,cPE,gg)
_(oRE,oTE)
return oRE
}
oNE.wxXCkey=4
_2z(z,5,fOE,e,s,gg,oNE,'item','index','id')
bKE.wxXCkey=1
bKE.wxXCkey=3
_(r,eJE)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx64_16()
var aVE=_n('view')
_rz(z,aVE,'class',0,e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,1,e,s,gg)){tWE.wxVkey=1
var eXE=_v()
_(tWE,eXE)
if(_oz(z,2,e,s,gg)){eXE.wxVkey=1
var bYE=_mz(z,'b',['customClass',3,'name',1],[],e,s,gg)
_(eXE,bYE)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
}
var oZE=_v()
_(aVE,oZE)
var x1E=function(f3E,o2E,c4E,gg){
var o6E=_mz(z,'a',['content',7,'showPriceInfo',1],[],f3E,o2E,gg)
_(c4E,o6E)
return c4E
}
oZE.wxXCkey=4
_2z(z,5,x1E,e,s,gg,oZE,'item','index','id')
tWE.wxXCkey=1
tWE.wxXCkey=3
_(r,aVE)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx64_17()
var o8E=_v()
_(r,o8E)
if(_oz(z,0,e,s,gg)){o8E.wxVkey=1
var l9E=_n('view')
_rz(z,l9E,'class',1,e,s,gg)
var a0E=_v()
_(l9E,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_mz(z,'c',['authTypeList',6,'bind:next',1,'class',2,'data-index',3,'id',4,'needWxAuth',5,'scene',6],[],bCF,eBF,gg)
var fGF=_n('view')
_rz(z,fGF,'class',13,bCF,eBF,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,14,bCF,eBF,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,15,bCF,eBF,gg)){hIF.wxVkey=1
}
var oLF=_n('view')
_rz(z,oLF,'class',16,bCF,eBF,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,17,bCF,eBF,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(oLF,aNF)
if(_oz(z,18,bCF,eBF,gg)){aNF.wxVkey=1
}
lMF.wxXCkey=1
aNF.wxXCkey=1
_(fGF,oLF)
var oJF=_v()
_(fGF,oJF)
if(_oz(z,19,bCF,eBF,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(fGF,cKF)
if(_oz(z,20,bCF,eBF,gg)){cKF.wxVkey=1
}
cHF.wxXCkey=1
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
_(oFF,fGF)
_(oDF,oFF)
return oDF
}
a0E.wxXCkey=4
_2z(z,4,tAF,e,s,gg,a0E,'item','coupon_index','id')
var tOF=_mz(z,'a',['bind:cancel',21,'confirmButtonText',1,'message',2,'show',3,'showCancelButton',4,'title',5,'useConfirmButtonSlot',6],[],e,s,gg)
var ePF=_mz(z,'view',['slot',28,'style',1],[],e,s,gg)
var bQF=_mz(z,'c',['authTypeList',30,'bind:next',1],[],e,s,gg)
var oRF=_mz(z,'b',['class',32,'customClass',1,'customStyle',2,'size',3],[],e,s,gg)
_(bQF,oRF)
_(ePF,bQF)
_(tOF,ePF)
_(l9E,tOF)
_(o8E,l9E)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx64_18()
var oTF=_v()
_(r,oTF)
if(_oz(z,0,e,s,gg)){oTF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',1,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,2,e,s,gg)){cVF.wxVkey=1
var hWF=_v()
_(cVF,hWF)
var oXF=function(oZF,cYF,l1F,gg){
var t3F=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'style',3],[],oZF,cYF,gg)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,9,oZF,cYF,gg)){e4F.wxVkey=1
}
e4F.wxXCkey=1
_(l1F,t3F)
return l1F
}
hWF.wxXCkey=2
_2z(z,3,oXF,e,s,gg,hWF,'item','index','alias')
}
var b5F=_mz(z,'a',['currentGroup',10,'eduGoods',1,'kdtId',2,'pageLifetimes',3,'themeColor',4,'totalGroupList',5],[],e,s,gg)
_(fUF,b5F)
cVF.wxXCkey=1
_(oTF,fUF)
}
oTF.wxXCkey=1
oTF.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx64_19()
var x7F=_v()
_(r,x7F)
if(_oz(z,0,e,s,gg)){x7F.wxVkey=1
var o8F=_n('view')
_rz(z,o8F,'class',1,e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,2,e,s,gg)){f9F.wxVkey=1
var c0F=_mz(z,'b',['bindtap',3,'businessModule',1],[],e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,5,e,s,gg)){hAG.wxVkey=1
var oBG=_mz(z,'c',['customClass',6,'name',1,'style',2],[],e,s,gg)
_(hAG,oBG)
}
hAG.wxXCkey=1
hAG.wxXCkey=3
_(f9F,c0F)
}
var cCG=_v()
_(o8F,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_v()
_(tGG,bIG)
if(_oz(z,11,aFG,lEG,gg)){bIG.wxVkey=1
var cNG=_mz(z,'a',['class',12,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],aFG,lEG,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,18,aFG,lEG,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,19,aFG,lEG,gg)){oPG.wxVkey=1
var cQG=_mz(z,'view',['class',20,'slot',1],[],aFG,lEG,gg)
var oRG=_mz(z,'c',['color',22,'name',1],[],aFG,lEG,gg)
_(cQG,oRG)
_(oPG,cQG)
}
var lSG=_mz(z,'view',['class',24,'slot',1],[],aFG,lEG,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,26,aFG,lEG,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,27,aFG,lEG,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(cNG,lSG)
hOG.wxXCkey=1
oPG.wxXCkey=1
oPG.wxXCkey=3
_(bIG,cNG)
}
var oJG=_v()
_(tGG,oJG)
if(_oz(z,28,aFG,lEG,gg)){oJG.wxVkey=1
var eVG=_mz(z,'a',['class',29,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],aFG,lEG,gg)
var bWG=_mz(z,'view',['class',35,'slot',1],[],aFG,lEG,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,37,aFG,lEG,gg)){oXG.wxVkey=1
}
oXG.wxXCkey=1
_(eVG,bWG)
var xYG=_mz(z,'view',['class',38,'slot',1],[],aFG,lEG,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,40,aFG,lEG,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,41,aFG,lEG,gg)){f1G.wxVkey=1
}
oZG.wxXCkey=1
f1G.wxXCkey=1
_(eVG,xYG)
_(oJG,eVG)
}
var xKG=_v()
_(tGG,xKG)
if(_oz(z,42,aFG,lEG,gg)){xKG.wxVkey=1
var c2G=_mz(z,'a',['class',43,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],aFG,lEG,gg)
var o4G=_mz(z,'view',['class',49,'slot',1],[],aFG,lEG,gg)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,51,aFG,lEG,gg)){c5G.wxVkey=1
}
c5G.wxXCkey=1
_(c2G,o4G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,52,aFG,lEG,gg)){h3G.wxVkey=1
}
var o6G=_mz(z,'view',['class',53,'slot',1],[],aFG,lEG,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,55,aFG,lEG,gg)){l7G.wxVkey=1
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,56,aFG,lEG,gg)){a8G.wxVkey=1
}
l7G.wxXCkey=1
a8G.wxXCkey=1
_(c2G,o6G)
h3G.wxXCkey=1
_(xKG,c2G)
}
var oLG=_v()
_(tGG,oLG)
if(_oz(z,57,aFG,lEG,gg)){oLG.wxVkey=1
var t9G=_mz(z,'a',['class',58,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],aFG,lEG,gg)
var bAH=_mz(z,'view',['class',64,'slot',1],[],aFG,lEG,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,66,aFG,lEG,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
_(t9G,bAH)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,67,aFG,lEG,gg)){e0G.wxVkey=1
var xCH=_mz(z,'view',['class',68,'slot',1],[],aFG,lEG,gg)
var oDH=_mz(z,'c',['color',70,'name',1,'style',2],[],aFG,lEG,gg)
_(xCH,oDH)
_(e0G,xCH)
}
var fEH=_mz(z,'view',['class',73,'slot',1],[],aFG,lEG,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,75,aFG,lEG,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,76,aFG,lEG,gg)){hGH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
_(t9G,fEH)
e0G.wxXCkey=1
e0G.wxXCkey=3
_(oLG,t9G)
}
var fMG=_v()
_(tGG,fMG)
if(_oz(z,77,aFG,lEG,gg)){fMG.wxVkey=1
var oHH=_mz(z,'a',['class',78,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],aFG,lEG,gg)
var oJH=_mz(z,'view',['class',84,'slot',1],[],aFG,lEG,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,86,aFG,lEG,gg)){lKH.wxVkey=1
}
lKH.wxXCkey=1
_(oHH,oJH)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,87,aFG,lEG,gg)){cIH.wxVkey=1
var aLH=_mz(z,'view',['class',88,'slot',1],[],aFG,lEG,gg)
var tMH=_mz(z,'c',['color',90,'name',1,'style',2],[],aFG,lEG,gg)
_(aLH,tMH)
_(cIH,aLH)
}
var eNH=_mz(z,'view',['class',93,'slot',1],[],aFG,lEG,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,95,aFG,lEG,gg)){bOH.wxVkey=1
}
var oPH=_v()
_(eNH,oPH)
if(_oz(z,96,aFG,lEG,gg)){oPH.wxVkey=1
}
bOH.wxXCkey=1
oPH.wxXCkey=1
_(oHH,eNH)
cIH.wxXCkey=1
cIH.wxXCkey=3
_(fMG,oHH)
}
bIG.wxXCkey=1
bIG.wxXCkey=3
oJG.wxXCkey=1
oJG.wxXCkey=3
xKG.wxXCkey=1
xKG.wxXCkey=3
oLG.wxXCkey=1
oLG.wxXCkey=3
fMG.wxXCkey=1
fMG.wxXCkey=3
return tGG
}
cCG.wxXCkey=4
_2z(z,9,oDG,e,s,gg,cCG,'item','index','id')
f9F.wxXCkey=1
f9F.wxXCkey=3
_(x7F,o8F)
}
x7F.wxXCkey=1
x7F.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx64_20()
var oRH=_v()
_(r,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_mz(z,'a',['appId',4,'bind:contactback',1,'bind:navigate',2,'customStyle',3,'data-imageUrl',4,'data-index',5,'im',6,'linkType',7,'path',8,'shortLink',9,'style',10,'useShortLink',11],[],hUH,cTH,gg)
_(oVH,oXH)
return oVH
}
oRH.wxXCkey=4
_2z(z,2,fSH,e,s,gg,oRH,'item','itemIndex','itemIndex')
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx64_21()
var aZH=_mz(z,'a',['bizName',0,'componentIndex',1,'componentLoggerType',1,'goodsNumber',2,'layoutConfig',3,'pageRandomNumber',4,'titleConfig',5],[],e,s,gg)
_(r,aZH)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx64_22()
var e2H=_mz(z,'e',['autoCheck',0,'bind:load',1,'disabled',1,'finished',2,'loading',3],[],e,s,gg)
var b3H=_mz(z,'a',['bind:buy',5,'bind:item-click',1,'bind:load-more',2,'borderRadiusType',3,'buyBtnExpress',4,'componentIndex',5,'cornerMarkImage',6,'cornerMarkType',7,'exhibitionTag',8,'extraData',9,'goodsMargin',13,'id',14,'imageFillStyle',15,'imageRatio',16,'infoData',17,'isShowMore',18,'layout',19,'list',20,'moreUrl',21,'openSwipePagination',22,'pageMargin',23,'showCornerMark',24,'showLabel',25,'sizeType',26,'skeletonNumber',27],['wx-goods-item-extra',10,'wx-goods-item-price',11,'wx-goods-item-tag-info',12],e,s,gg)
_(e2H,b3H)
_(r,e2H)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx64_23()
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
var o6H=_n('b')
_rz(z,o6H,'size',1,e,s,gg)
_(x5H,o6H)
}
else if(_oz(z,2,e,s,gg)){x5H.wxVkey=2
var f7H=_mz(z,'view',['bind:tap',3,'class',1],[],e,s,gg)
var c8H=_mz(z,'a',['customClass',5,'memberCount',1,'startedAt',2,'state',3],[],e,s,gg)
_(f7H,c8H)
_(x5H,f7H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
x5H.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx64_24()
var o0H=_v()
_(r,o0H)
if(_oz(z,0,e,s,gg)){o0H.wxVkey=1
var cAI=_mz(z,'a',['backgroundColor',1,'bind:contactback',1,'bind:itemClick',2,'bind:navigate',3,'borderWidth',4,'color',5,'cornerType',6,'count',7,'im',8,'imageStyle',9,'images',10,'indicator',11,'pageMargin',12,'showMethod',13,'size',14,'slideSetting',15,'swipeFill',16],[],e,s,gg)
_(o0H,cAI)
}
var oBI=_mz(z,'b',['bind:cancel',18,'confirmButtonText',1,'message',2,'show',3,'showCancelButton',4,'title',5,'useConfirmButtonSlot',6],[],e,s,gg)
var lCI=_mz(z,'view',['slot',25,'style',1],[],e,s,gg)
var aDI=_mz(z,'d',['authTypeList',27,'bind:next',1],[],e,s,gg)
var tEI=_mz(z,'c',['class',29,'customClass',1,'customStyle',2,'size',3],[],e,s,gg)
_(aDI,tEI)
_(lCI,aDI)
_(oBI,lCI)
_(r,oBI)
o0H.wxXCkey=1
o0H.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx64_25()
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx64_26()
var oHI=_v()
_(r,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_mz(z,'navigator',['class',3,'data-index',1,'url',2],[],fKI,oJI,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,6,fKI,oJI,gg)){cOI.wxVkey=1
}
var oPI=_mz(z,'a',['customClass',7,'name',1],[],fKI,oJI,gg)
_(oNI,oPI)
cOI.wxXCkey=1
_(cLI,oNI)
return cLI
}
oHI.wxXCkey=4
_2z(z,1,xII,e,s,gg,oHI,'item','listIndex','{{ item.linkUrl }}-{{ listIndex }}')
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx64_27()
var aRI=_v()
_(r,aRI)
if(_oz(z,0,e,s,gg)){aRI.wxVkey=1
var tSI=_n('view')
_rz(z,tSI,'class',1,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,2,e,s,gg)){eTI.wxVkey=1
var bUI=_v()
_(eTI,bUI)
if(_oz(z,3,e,s,gg)){bUI.wxVkey=1
var oVI=_mz(z,'b',['customClass',4,'name',1],[],e,s,gg)
_(bUI,oVI)
}
bUI.wxXCkey=1
bUI.wxXCkey=3
}
var xWI=_v()
_(tSI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_mz(z,'a',['liveItem',8,'showPriceInfo',1],[],cZI,fYI,gg)
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=4
_2z(z,6,oXI,e,s,gg,xWI,'item','index','id')
eTI.wxXCkey=1
eTI.wxXCkey=3
_(aRI,tSI)
}
aRI.wxXCkey=1
aRI.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx64_28()
var l5I=_mz(z,'a',['bg',0,'color',1,'customClass',1,'opacity',2],[],e,s,gg)
_(r,l5I)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx64_29()
var t7I=_mz(z,'d',['autoCheck',0,'bind:load',1,'class',1,'disabled',2,'finished',3,'loading',4],[],e,s,gg)
var e8I=_mz(z,'a',['appId',6,'bind:buy',1,'bind:item-click',2,'bind:load-more',3,'borderRadiusType',4,'class',5,'extraData',6,'goodsMargin',9,'id',10,'imageFillStyle',11,'infoData',12,'isShowMore',13,'layout',14,'list',15,'openSwipePagination',16,'pageMargin',17,'redirectType',18,'showPriceLabel',19,'showcaseClass',20,'sizeType',21],['wx-goods-item-price',7,'wx-goods-item-tags',8],e,s,gg)
_(t7I,e8I)
_(r,t7I)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx64_30()
var o0I=_v()
_(r,o0I)
if(_oz(z,0,e,s,gg)){o0I.wxVkey=1
var xAJ=_n('view')
_rz(z,xAJ,'class',1,e,s,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,2,e,s,gg)){oBJ.wxVkey=1
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,3,e,s,gg)){fCJ.wxVkey=1
var cDJ=_mz(z,'b',['customClass',4,'name',1],[],e,s,gg)
_(fCJ,cDJ)
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
}
var hEJ=_v()
_(xAJ,hEJ)
var oFJ=function(oHJ,cGJ,lIJ,gg){
var tKJ=_mz(z,'a',['alias',8,'count',1,'cover',2,'hasBuy',3,'isFree',4,'isPaid',5,'isVip',6,'noBorder',7,'price',8,'showPrice',9,'showPriceInfo',10,'subCount',11,'summary',12,'title',13],[],oHJ,cGJ,gg)
_(lIJ,tKJ)
return lIJ
}
hEJ.wxXCkey=4
_2z(z,6,oFJ,e,s,gg,hEJ,'item','index','id')
oBJ.wxXCkey=1
oBJ.wxXCkey=3
_(o0I,xAJ)
}
o0I.wxXCkey=1
o0I.wxXCkey=3
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx64_31()
var bMJ=_v()
_(r,bMJ)
if(_oz(z,0,e,s,gg)){bMJ.wxVkey=1
var oNJ=_mz(z,'view',['catch:tap',1,'class',1,'style',2],[],e,s,gg)
var xOJ=_n('view')
_rz(z,xOJ,'class',4,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,5,e,s,gg)){oPJ.wxVkey=1
}
var fQJ=_n('view')
_rz(z,fQJ,'class',6,e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,7,e,s,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(fQJ,hSJ)
if(_oz(z,8,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_v()
_(fQJ,oTJ)
if(_oz(z,9,e,s,gg)){oTJ.wxVkey=1
var cUJ=_mz(z,'b',['exhibitionTag',10,'goodsInfo',1,'infoData',2],[],e,s,gg)
_(oTJ,cUJ)
}
var oVJ=_n('view')
_rz(z,oVJ,'class',13,e,s,gg)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,14,e,s,gg)){lWJ.wxVkey=1
var eZJ=_n('view')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,15,e,s,gg)){b1J.wxVkey=1
var o2J=_mz(z,'c',['color',16,'customClass',1],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,18,e,s,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
_(b1J,o2J)
}
else{b1J.wxVkey=2
}
b1J.wxXCkey=1
b1J.wxXCkey=3
_(lWJ,eZJ)
}
var aXJ=_v()
_(oVJ,aXJ)
if(_oz(z,20,e,s,gg)){aXJ.wxVkey=1
var o4J=_mz(z,'a',['alias',21,'bind:buy',1,'bind:user-authorize-change',2,'btnWrapClass',3,'buttonSize',4,'buttonText',5,'class',6,'redirectType',7,'type',8],[],e,s,gg)
_(aXJ,o4J)
}
var tYJ=_v()
_(oVJ,tYJ)
if(_oz(z,30,e,s,gg)){tYJ.wxVkey=1
}
lWJ.wxXCkey=1
lWJ.wxXCkey=3
aXJ.wxXCkey=1
aXJ.wxXCkey=3
tYJ.wxXCkey=1
_(fQJ,oVJ)
cRJ.wxXCkey=1
hSJ.wxXCkey=1
oTJ.wxXCkey=1
oTJ.wxXCkey=3
_(xOJ,fQJ)
oPJ.wxXCkey=1
_(oNJ,xOJ)
_(bMJ,oNJ)
}
bMJ.wxXCkey=1
bMJ.wxXCkey=3
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx64_32()
var c6J=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,2,e,s,gg)){h7J.wxVkey=1
var o8J=_v()
_(h7J,o8J)
var c9J=function(lAK,o0J,aBK,gg){
var eDK=_mz(z,'b',['active',7,'bind:buy',1,'bind:item-click',2,'bind:load',3,'bind:user-authorize-change',4,'borderCircle',5,'buttonText',6,'buyBtnType',7,'goodsIndex',8,'goodsItem',9,'goodsMargin',10,'imageFillMode',11,'infoData',12,'layoutItemStyle',13,'pageMargin',14,'showBuyBtn',15,'showOriginPrice',16,'showPrice',17,'showSubTitle',18,'showTitle',19,'textWeight',20],[],lAK,o0J,gg)
_(aBK,eDK)
return aBK
}
o8J.wxXCkey=4
_2z(z,5,c9J,e,s,gg,o8J,'goodsItem','idx','_id')
}
else if(_oz(z,28,e,s,gg)){h7J.wxVkey=2
var bEK=_n('view')
_rz(z,bEK,'class',29,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,30,e,s,gg)){oFK.wxVkey=1
}
else{oFK.wxVkey=2
var xGK=_n('a')
_rz(z,xGK,'type',32,e,s,gg)
_(oFK,xGK)
}
oFK.wxXCkey=1
oFK.wxXCkey=3
_(h7J,bEK)
}
h7J.wxXCkey=1
h7J.wxXCkey=3
h7J.wxXCkey=3
_(r,c6J)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx64_33()
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx64_34()
var cJK=_n('view')
_rz(z,cJK,'class',0,e,s,gg)
var hKK=_mz(z,'a',['bind:handleChange',1,'bind:handleScroll',1,'navList',2,'selectedGroup',3],[],e,s,gg)
_(cJK,hKK)
var oLK=_mz(z,'scroll-view',['bind:scroll',5,'bind:touchstart',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
var oNK=function(aPK,lOK,tQK,gg){
var bSK=_mz(z,'b',['appId',14,'bind:buy',1,'bind:set-height',2,'bind:user-authorize-change',3,'goodsListConfig',4,'groupIndex',5,'groupItem',6,'infoData',7,'kdtId',8,'offlineId',9],[],aPK,lOK,gg)
_(tQK,bSK)
return tQK
}
cMK.wxXCkey=4
_2z(z,12,oNK,e,s,gg,cMK,'group','navIndex','alias')
_(cJK,oLK)
_(r,cJK)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx64_35()
var xUK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,2,e,s,gg)){oVK.wxVkey=1
var fWK=_mz(z,'a',['color',3,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(oVK,fWK)
}
oVK.wxXCkey=1
oVK.wxXCkey=3
_(r,xUK)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx64_36()
var hYK=_n('view')
_rz(z,hYK,'class',0,e,s,gg)
var c1K=_v()
_(hYK,c1K)
var o2K=function(a4K,l3K,t5K,gg){
var b7K=_mz(z,'view',['bindtap',3,'class',1,'data-item',2,'key',3],[],a4K,l3K,gg)
var o8K=_n('view')
_rz(z,o8K,'class',7,a4K,l3K,gg)
var o0K=_n('view')
_rz(z,o0K,'class',8,a4K,l3K,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,9,a4K,l3K,gg)){fAL.wxVkey=1
}
var cBL=_v()
_(o0K,cBL)
if(_oz(z,10,a4K,l3K,gg)){cBL.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',11,a4K,l3K,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,12,a4K,l3K,gg)){oDL.wxVkey=1
}
var cEL=_mz(z,'a',['bind:thumbClick',13,'infoData',1,'itemData',2,'layout',3,'theme',4],[],a4K,l3K,gg)
_(hCL,cEL)
oDL.wxXCkey=1
_(cBL,hCL)
}
fAL.wxXCkey=1
cBL.wxXCkey=1
cBL.wxXCkey=3
_(o8K,o0K)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,18,a4K,l3K,gg)){x9K.wxVkey=1
var oFL=_n('view')
_rz(z,oFL,'class',19,a4K,l3K,gg)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,20,a4K,l3K,gg)){lGL.wxVkey=1
}
var aHL=_mz(z,'a',['bind:thumbClick',21,'infoData',1,'itemData',2,'wrapperClass',3],[],a4K,l3K,gg)
_(oFL,aHL)
lGL.wxXCkey=1
_(x9K,oFL)
}
x9K.wxXCkey=1
x9K.wxXCkey=3
_(b7K,o8K)
_(t5K,b7K)
return t5K
}
c1K.wxXCkey=4
_2z(z,2,o2K,e,s,gg,c1K,'itemData','index','')
var oZK=_v()
_(hYK,oZK)
if(_oz(z,25,e,s,gg)){oZK.wxVkey=1
var tIL=_n('b')
_(oZK,tIL)
}
oZK.wxXCkey=1
oZK.wxXCkey=3
_(r,hYK)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx64_37()
var bKL=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,2,e,s,gg)){oLL.wxVkey=1
var xML=_mz(z,'a',['color',3,'name',1,'size',2],[],e,s,gg)
_(oLL,xML)
}
oLL.wxXCkey=1
oLL.wxXCkey=3
_(r,bKL)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx64_38()
var fOL=_v()
_(r,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_mz(z,'view',[':key',2,'bindtap',1,'class',2,'data-item',3],[],oRL,hQL,gg)
var aVL=_n('view')
_rz(z,aVL,'class',6,oRL,hQL,gg)
var eXL=_n('view')
_rz(z,eXL,'class',7,oRL,hQL,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,8,oRL,hQL,gg)){bYL.wxVkey=1
}
var oZL=_mz(z,'a',['bindthumbClick',9,'infoData',1,'itemData',2,'layout',3,'wrapperClass',4],[],oRL,hQL,gg)
_(eXL,oZL)
bYL.wxXCkey=1
_(aVL,eXL)
var tWL=_v()
_(aVL,tWL)
if(_oz(z,14,oRL,hQL,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
_(lUL,aVL)
_(cSL,lUL)
return cSL
}
fOL.wxXCkey=4
_2z(z,1,cPL,e,s,gg,fOL,'itemData','index','')
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx64_39()
var o2L=_v()
_(r,o2L)
var f3L=function(h5L,c4L,o6L,gg){
var o8L=_v()
_(o6L,o8L)
var l9L=function(tAM,a0L,eBM,gg){
var oDM=_mz(z,'view',['bindtap',7,'class',1,'data-item',2],[],tAM,a0L,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,10,tAM,a0L,gg)){xEM.wxVkey=1
var oFM=_n('view')
_rz(z,oFM,'class',11,tAM,a0L,gg)
var fGM=_v()
_(oFM,fGM)
if(_oz(z,12,tAM,a0L,gg)){fGM.wxVkey=1
}
var cHM=_mz(z,'a',['infoData',13,'itemData',1,'layout',2,'theme',3],[],tAM,a0L,gg)
_(oFM,cHM)
fGM.wxXCkey=1
_(xEM,oFM)
}
else if(_oz(z,17,tAM,a0L,gg)){xEM.wxVkey=2
var hIM=_n('view')
_rz(z,hIM,'class',18,tAM,a0L,gg)
var cKM=_mz(z,'a',['bindthumbClick',19,'infoData',1,'itemData',2,'layout',3,'wrapperClass',4],[],tAM,a0L,gg)
_(hIM,cKM)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,24,tAM,a0L,gg)){oJM.wxVkey=1
}
oJM.wxXCkey=1
_(xEM,hIM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
xEM.wxXCkey=3
_(eBM,oDM)
return eBM
}
o8L.wxXCkey=4
_2z(z,5,l9L,h5L,c4L,gg,o8L,'itemData','index','{{ index }}')
return o6L
}
o2L.wxXCkey=4
_2z(z,2,f3L,e,s,gg,o2L,'flatList','idx','{{ idx }}')
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx64_40()
var lMM=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aNM=_mz(z,'a',['color',2,'name',1,'size',2],[],e,s,gg)
_(lMM,aNM)
_(r,lMM)
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx64_41()
var ePM=_v()
_(r,ePM)
if(_oz(z,0,e,s,gg)){ePM.wxVkey=1
var bQM=_n('view')
_rz(z,bQM,'class',1,e,s,gg)
var oRM=_v()
_(bQM,oRM)
if(_oz(z,2,e,s,gg)){oRM.wxVkey=1
}
var xSM=_v()
_(bQM,xSM)
if(_oz(z,3,e,s,gg)){xSM.wxVkey=1
}
oRM.wxXCkey=1
xSM.wxXCkey=1
_(ePM,bQM)
}
ePM.wxXCkey=1
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx64_42()
var fUM=_n('view')
_rz(z,fUM,'class',0,e,s,gg)
var oXM=_mz(z,'a',['pageTitle',1,'showEnterShop',1],[],e,s,gg)
_(fUM,oXM)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,3,e,s,gg)){cVM.wxVkey=1
var cYM=_mz(z,'f',['bind:load',4,'finished',1,'loading',2],[],e,s,gg)
var oZM=_mz(z,'c',['infoData',7,'isSwipeLayout',1,'itemData',2,'list',3,'needLoadMore',4],[],e,s,gg)
_(cYM,oZM)
_(cVM,cYM)
}
else if(_oz(z,12,e,s,gg)){cVM.wxVkey=2
var l1M=_mz(z,'f',['bind:load',13,'finished',1,'loading',2],[],e,s,gg)
var a2M=_mz(z,'d',['infoData',16,'list',1],[],e,s,gg)
_(l1M,a2M)
_(cVM,l1M)
}
else if(_oz(z,18,e,s,gg)){cVM.wxVkey=3
var t3M=_mz(z,'f',['bind:load',19,'finished',1,'loading',2],[],e,s,gg)
var e4M=_mz(z,'e',['infoData',22,'list',1],[],e,s,gg)
_(t3M,e4M)
_(cVM,t3M)
}
else if(_oz(z,24,e,s,gg)){cVM.wxVkey=4
var b5M=_mz(z,'f',['bind:load',25,'finished',1,'loading',2],[],e,s,gg)
var o6M=_v()
_(b5M,o6M)
var x7M=function(f9M,o8M,c0M,gg){
var oBN=_mz(z,'c',['infoData',30,'itemData',1,'list',2],[],f9M,o8M,gg)
_(c0M,oBN)
return c0M
}
o6M.wxXCkey=4
_2z(z,29,x7M,e,s,gg,o6M,'waterfallRow','index','')
_(cVM,b5M)
}
var hWM=_v()
_(fUM,hWM)
if(_oz(z,33,e,s,gg)){hWM.wxVkey=1
var cCN=_n('b')
_(hWM,cCN)
}
cVM.wxXCkey=1
cVM.wxXCkey=3
cVM.wxXCkey=3
cVM.wxXCkey=3
cVM.wxXCkey=3
hWM.wxXCkey=1
hWM.wxXCkey=3
_(r,fUM)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx64_43()
var lEN=_mz(z,'a',['backgroundColor',0,'color',1,'leftIcon',1,'scrollable',2,'speed',3,'text',4],[],e,s,gg)
_(r,lEN)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx64_44()
var tGN=_v()
_(r,tGN)
if(_oz(z,0,e,s,gg)){tGN.wxVkey=1
}
tGN.wxXCkey=1
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx64_45()
var bIN=_n('view')
_rz(z,bIN,'class',0,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,1,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,2,e,s,gg)){xKN.wxVkey=1
var oLN=_n('view')
_rz(z,oLN,'class',3,e,s,gg)
var fMN=_mz(z,'view',['bind:tap',4,'class',1],[],e,s,gg)
var cNN=_mz(z,'a',['class',6,'name',1,'size',2],[],e,s,gg)
_(fMN,cNN)
_(oLN,fMN)
var hON=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var oPN=_mz(z,'a',['class',11,'name',1,'size',2],[],e,s,gg)
_(hON,oPN)
var cQN=_mz(z,'a',['class',14,'name',1,'size',2],[],e,s,gg)
_(hON,cQN)
_(oLN,hON)
var oRN=_mz(z,'a',['class',17,'name',1,'size',2],[],e,s,gg)
_(oLN,oRN)
_(xKN,oLN)
}
oJN.wxXCkey=1
xKN.wxXCkey=1
xKN.wxXCkey=3
_(r,bIN)
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx64_46()
var aTN=_v()
_(r,aTN)
if(_oz(z,0,e,s,gg)){aTN.wxVkey=1
var tUN=_mz(z,'swiper',['autoplay',1,'bind:change',1,'indicatorActiveColor',2,'indicatorDots',3,'style',4],[],e,s,gg)
var eVN=_v()
_(tUN,eVN)
var bWN=function(xYN,oXN,oZN,gg){
var c2N=_mz(z,'swiper-item',['bind:tap',9,'data-index',1,'style',2],[],xYN,oXN,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,12,xYN,oXN,gg)){h3N.wxVkey=1
}
h3N.wxXCkey=1
_(oZN,c2N)
return oZN
}
eVN.wxXCkey=2
_2z(z,7,bWN,e,s,gg,eVN,'item','index','unique')
_(aTN,tUN)
}
aTN.wxXCkey=1
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx64_47()
var c5N=_v()
_(r,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
}
var o6N=_n('view')
_rz(z,o6N,'class',1,e,s,gg)
var a8N=_n('view')
_rz(z,a8N,'class',2,e,s,gg)
var e0N=_n('view')
_rz(z,e0N,'class',3,e,s,gg)
var bAO=_mz(z,'a',['class',4,'color',1],[],e,s,gg)
_(e0N,bAO)
var oBO=_mz(z,'a',['class',6,'color',1],[],e,s,gg)
_(e0N,oBO)
var xCO=_mz(z,'a',['class',8,'color',1],[],e,s,gg)
_(e0N,xCO)
_(a8N,e0N)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,10,e,s,gg)){t9N.wxVkey=1
}
t9N.wxXCkey=1
_(o6N,a8N)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,11,e,s,gg)){l7N.wxVkey=1
var oDO=_mz(z,'b',['alias',12,'bind:buy',1,'btnWrapClass',2,'buttonSize',3,'buttonText',4,'extraData',5,'id',6,'needWxAuth',7,'redirectType',8,'type',9],[],e,s,gg)
_(l7N,oDO)
}
l7N.wxXCkey=1
l7N.wxXCkey=3
_(r,o6N)
c5N.wxXCkey=1
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx64_48()
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx64_49()
var hGO=_v()
_(r,hGO)
if(_oz(z,0,e,s,gg)){hGO.wxVkey=1
var oHO=_mz(z,'a',['appId',1,'bind:buy',1,'bind:item-click',2,'id',5,'imageFillStyle',6,'imageRatio',7,'infoData',8,'isShowMore',9,'layout',10,'list',11,'moreUrl',12,'redirectType',13],['wx-goods-item-price',3,'wx-goods-item-tag-info',4],e,s,gg)
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx64_50()
var oJO=_n('view')
_rz(z,oJO,'class',0,e,s,gg)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,1,e,s,gg)){lKO.wxVkey=1
var tMO=_mz(z,'a',['appId',2,'bind:buy',1,'bind:item-click',2,'buttonText',3,'buyButtonType',4,'cornerMarkImage',5,'cornerMarkType',6,'imageFillStyle',7,'imageRatio',8,'layout',9,'list',10,'redirectType',11,'showBuyButton',12,'showCornerMark',13,'showPrice',14,'showSubTitle',15,'showTitle',16,'sizeType',17],[],e,s,gg)
_(lKO,tMO)
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,20,e,s,gg)){aLO.wxVkey=1
var eNO=_mz(z,'view',['bind:tap',21,'class',1],[],e,s,gg)
var bOO=_mz(z,'b',['class',23,'type',1],[],e,s,gg)
_(eNO,bOO)
_(aLO,eNO)
}
lKO.wxXCkey=1
lKO.wxXCkey=3
aLO.wxXCkey=1
aLO.wxXCkey=3
_(r,oJO)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx64_51()
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx64_52()
var oRO=_v()
_(r,oRO)
if(_oz(z,0,e,s,gg)){oRO.wxVkey=1
var fSO=_mz(z,'a',['bind:scan-icon-click',1,'bind:swipe-change',1,'bindtap',2,'borderMethodStyle',3,'borderStyleColor',4,'borderStyleHeight',5,'class',6,'hotSearchKeys',7,'positionShowMethod',8,'positionType',9,'scrollInterval',10,'scrollWords',11,'searchBg',12,'showScan',13,'textAlignMethod',14,'textColor',15,'zIndex',16],[],e,s,gg)
_(oRO,fSO)
}
oRO.wxXCkey=1
oRO.wxXCkey=3
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
d_[x[52]]["socialFansGroup"]=function(e,s,r,gg){
var z=gz$gwx64_53()
var b=x[52]+':socialFansGroup'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/social-fans/index.wxml"],"",1)
if(p_[b]){_wl(b,x[52]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m52=function(e,s,r,gg){
var z=gz$gwx64_53()
var hUO=_n('view')
_rz(z,hUO,'class',0,e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,1,e,s,gg)){oVO.wxVkey=1
var cWO=_mz(z,'button',['bind:contact',2,'businessId',1,'class',2,'openType',3,'sendMessageImg',4,'sendMessagePath',5,'sendMessageTitle',6,'sessionFrom',7,'showMessageCard',8],[],e,s,gg)
var oXO=_v()
_(cWO,oXO)
var lYO=_oz(z,12,e,s,gg)
var aZO=_gd(x[52],lYO,e_,d_)
if(aZO){
var t1O=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
oXO.wxXCkey=3
aZO(t1O,t1O,oXO,gg)
gg.f=cur_globalf
}
else _w(lYO,x[52],1,428)
_(oVO,cWO)
}
else if(_oz(z,13,e,s,gg)){oVO.wxVkey=2
var e2O=_mz(z,'button',['bind:tap',14,'class',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
var o4O=_oz(z,17,e,s,gg)
var x5O=_gd(x[52],o4O,e_,d_)
if(x5O){
var o6O=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
b3O.wxXCkey=3
x5O(o6O,o6O,b3O,gg)
gg.f=cur_globalf
}
else _w(o4O,x[52],1,631)
_(oVO,e2O)
}
else if(_oz(z,18,e,s,gg)){oVO.wxVkey=3
var f7O=_n('a')
_rz(z,f7O,'bind:loadError',19,e,s,gg)
_(oVO,f7O)
}
else if(_oz(z,20,e,s,gg)){oVO.wxVkey=4
}
else if(_oz(z,21,e,s,gg)){oVO.wxVkey=5
}
oVO.wxXCkey=1
oVO.wxXCkey=3
_(r,hUO)
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx64_54()
var h9O=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var cAP=_n('view')
_rz(z,cAP,'class',2,e,s,gg)
var lCP=_mz(z,'a',['customClass',3,'name',1,'size',2],[],e,s,gg)
_(cAP,lCP)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,6,e,s,gg)){oBP.wxVkey=1
var aDP=_mz(z,'b',['customClass',7,'type',1],[],e,s,gg)
_(oBP,aDP)
}
var tEP=_n('view')
_rz(z,tEP,'class',9,e,s,gg)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,10,e,s,gg)){eFP.wxVkey=1
}
var bGP=_mz(z,'a',['customClass',11,'name',1],[],e,s,gg)
_(tEP,bGP)
eFP.wxXCkey=1
_(cAP,tEP)
oBP.wxXCkey=1
oBP.wxXCkey=3
_(h9O,cAP)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,13,e,s,gg)){o0O.wxVkey=1
}
o0O.wxXCkey=1
_(r,h9O)
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
d_[x[54]]["storeinfo__logo-img"]=function(e,s,r,gg){
var z=gz$gwx64_55()
var b=x[54]+':storeinfo__logo-img'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/storeinfo/index.wxml"],"",1)
if(p_[b]){_wl(b,x[54]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[54]]["storeinfo__store-name"]=function(e,s,r,gg){
var z=gz$gwx64_55()
var b=x[54]+':storeinfo__store-name'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/storeinfo/index.wxml"],"",1)
if(p_[b]){_wl(b,x[54]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[54]]["storeinfo__activity-info"]=function(e,s,r,gg){
var z=gz$gwx64_55()
var b=x[54]+':storeinfo__activity-info'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/storeinfo/index.wxml"],"",1)
if(p_[b]){_wl(b,x[54]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,15,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[54]]["storeinfo__goods-info"]=function(e,s,r,gg){
var z=gz$gwx64_55()
var b=x[54]+':storeinfo__goods-info'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/storeinfo/index.wxml"],"",1)
if(p_[b]){_wl(b,x[54]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m54=function(e,s,r,gg){
var z=gz$gwx64_55()
var xIP=_n('view')
_rz(z,xIP,'class',0,e,s,gg)
var hMP=_v()
_(xIP,hMP)
var oNP=_oz(z,2,e,s,gg)
var cOP=_gd(x[54],oNP,e_,d_)
if(cOP){
var oPP=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
hMP.wxXCkey=3
cOP(oPP,oPP,hMP,gg)
gg.f=cur_globalf
}
else _w(oNP,x[54],1,371)
var lQP=_v()
_(xIP,lQP)
var aRP=_oz(z,4,e,s,gg)
var tSP=_gd(x[54],aRP,e_,d_)
if(tSP){
var eTP=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
lQP.wxXCkey=3
tSP(eTP,eTP,lQP,gg)
gg.f=cur_globalf
}
else _w(aRP,x[54],1,440)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,5,e,s,gg)){oJP.wxVkey=1
var bUP=_v()
_(oJP,bUP)
var oVP=_oz(z,7,e,s,gg)
var xWP=_gd(x[54],oVP,e_,d_)
if(xWP){
var oXP=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
bUP.wxXCkey=3
xWP(oXP,oXP,bUP,gg)
gg.f=cur_globalf
}
else _w(oVP,x[54],1,517)
}
var fKP=_v()
_(xIP,fKP)
if(_oz(z,8,e,s,gg)){fKP.wxVkey=1
var fYP=_v()
_(fKP,fYP)
var cZP=_oz(z,10,e,s,gg)
var h1P=_gd(x[54],cZP,e_,d_)
if(h1P){
var o2P=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
fYP.wxXCkey=3
h1P(o2P,o2P,fYP,gg)
gg.f=cur_globalf
}
else _w(cZP,x[54],1,632)
}
var cLP=_v()
_(xIP,cLP)
if(_oz(z,11,e,s,gg)){cLP.wxVkey=1
}
oJP.wxXCkey=1
fKP.wxXCkey=1
cLP.wxXCkey=1
_(r,xIP)
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx64_56()
var o4P=_mz(z,'a',['activeTab',0,'bind:buy',1,'bind:tabChange',1,'extraData',2,'goodsListConfig',4,'loggerParams',5,'tabs',6,'tags',7],['wx-tag-item-tab',3],e,s,gg)
_(r,o4P)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx64_57()
var a6P=_mz(z,'b',['autoCheck',0,'bind:load',1,'disabled',1,'finished',2,'loading',3],[],e,s,gg)
var t7P=_mz(z,'a',['appId',5,'bind:buy',1,'bind:item-click',2,'bind:load-more',3,'borderRadiusType',4,'buttonText',5,'buyBtnExpress',6,'buyButtonType',7,'cornerMarkImage',8,'cornerMarkType',9,'extraData',10,'goodsMargin',11,'id',12,'imageFillStyle',13,'imageRatio',14,'isPlugin',15,'isShowMore',16,'layout',17,'list',18,'moreUrl',19,'openSwipePagination',20,'pageMargin',21,'showBuyButton',22,'showCornerMark',23,'showOriginPrice',24,'showPrice',25,'showSubTitle',26,'showTags',27,'showTitle',28,'sizeType',29,'skeletonNumber',30,'textAlignType',31,'textStyleType',32],[],e,s,gg)
_(a6P,t7P)
_(r,a6P)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx64_58()
var b9P=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xAQ=_mz(z,'b',['appId',2,'bind:contactback',1,'bind:navigate',2,'customClass',3,'customStyle',4,'im',5,'linkType',6,'path',7,'shortLink',8,'useShortLink',9],[],e,s,gg)
_(b9P,xAQ)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,12,e,s,gg)){o0P.wxVkey=1
var oBQ=_mz(z,'a',['class',13,'name',1],[],e,s,gg)
_(o0P,oBQ)
}
o0P.wxXCkey=1
o0P.wxXCkey=3
_(r,b9P)
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx64_59()
var cDQ=_mz(z,'a',['appId',0,'bind:contactback',1,'bind:navigate',1,'customClass',2,'customStyle',3,'im',4,'linkType',5,'path',6,'shortLink',7,'useShortLink',8],[],e,s,gg)
var hEQ=_n('view')
_rz(z,hEQ,'class',10,e,s,gg)
var oFQ=_v()
_(hEQ,oFQ)
if(_oz(z,11,e,s,gg)){oFQ.wxVkey=1
var cGQ=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,14,e,s,gg)){oHQ.wxVkey=1
}
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,15,e,s,gg)){lIQ.wxVkey=1
var aJQ=_mz(z,'b',['customClass',16,'name',1],[],e,s,gg)
_(lIQ,aJQ)
}
oHQ.wxXCkey=1
lIQ.wxXCkey=1
lIQ.wxXCkey=3
_(oFQ,cGQ)
}
var tKQ=_n('view')
_rz(z,tKQ,'class',18,e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,19,e,s,gg)){eLQ.wxVkey=1
}
var bMQ=_v()
_(tKQ,bMQ)
if(_oz(z,20,e,s,gg)){bMQ.wxVkey=1
var oNQ=_n('view')
_rz(z,oNQ,'class',21,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,22,e,s,gg)){xOQ.wxVkey=1
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,23,e,s,gg)){oPQ.wxVkey=1
}
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,24,e,s,gg)){fQQ.wxVkey=1
}
var cRQ=_v()
_(xOQ,cRQ)
if(_oz(z,25,e,s,gg)){cRQ.wxVkey=1
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,26,e,s,gg)){hSQ.wxVkey=1
}
else{hSQ.wxVkey=2
var oTQ=_mz(z,'a',['appId',28,'bind:contactback',1,'bind:navigate',2,'customClass',3,'im',4,'linkType',5,'path',6,'shortLink',7,'useShortLink',8],[],e,s,gg)
_(hSQ,oTQ)
}
hSQ.wxXCkey=1
hSQ.wxXCkey=3
}
oPQ.wxXCkey=1
fQQ.wxXCkey=1
cRQ.wxXCkey=1
cRQ.wxXCkey=3
}
else{xOQ.wxVkey=2
}
xOQ.wxXCkey=1
xOQ.wxXCkey=3
_(bMQ,oNQ)
}
eLQ.wxXCkey=1
bMQ.wxXCkey=1
bMQ.wxXCkey=3
_(hEQ,tKQ)
oFQ.wxXCkey=1
oFQ.wxXCkey=3
_(cDQ,hEQ)
_(r,cDQ)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx64_60()
var oVQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,2,e,s,gg)){lWQ.wxVkey=1
var eZQ=_mz(z,'a',['appId',3,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-type',4,'im',5,'linkType',6,'path',7,'shortLink',8,'useShortLink',9],[],e,s,gg)
_(lWQ,eZQ)
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,13,e,s,gg)){aXQ.wxVkey=1
}
var tYQ=_v()
_(oVQ,tYQ)
if(_oz(z,14,e,s,gg)){tYQ.wxVkey=1
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,15,e,s,gg)){b1Q.wxVkey=1
var o2Q=_mz(z,'a',['appId',16,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-type',4,'im',5,'linkType',6,'path',7,'shortLink',8,'useShortLink',9],[],e,s,gg)
_(b1Q,o2Q)
}
b1Q.wxXCkey=1
b1Q.wxXCkey=3
}
lWQ.wxXCkey=1
lWQ.wxXCkey=3
aXQ.wxXCkey=1
tYQ.wxXCkey=1
tYQ.wxXCkey=3
_(r,oVQ)
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx64_61()
var o4Q=_v()
_(r,o4Q)
if(_oz(z,0,e,s,gg)){o4Q.wxVkey=1
var f5Q=_mz(z,'a',['appId',1,'bind:buy',1,'bind:item-click',2,'borderRadiusType',3,'buttonText',4,'buyButtonType',5,'extraData',6,'goodsMargin',7,'imageFillStyle',8,'imageRatio',9,'isNew',10,'layout',11,'list',12,'pageData',13,'pageMargin',14,'pageRandomNumber',15,'pageUtils',16,'redirectType',17,'showBuyButton',18,'showCountDown',19,'showOriginPrice',20,'showPrice',21,'showStockNum',22,'showSubTitle',23,'showTitle',24,'sizeType',25,'textAlignType',26,'textStyleType',27],[],e,s,gg)
_(o4Q,f5Q)
}
o4Q.wxXCkey=1
o4Q.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx64_62()
var h7Q=_mz(z,'b',['autoCheck',0,'bind:load',1,'disabled',1,'finished',2,'id',3,'loading',4],[],e,s,gg)
var o8Q=_mz(z,'a',['appId',6,'bind:buy',1,'bind:item-click',2,'bind:load-more',3,'borderRadiusType',4,'buttonText',5,'buyButtonType',6,'extraData',7,'goodsMargin',8,'id',9,'imageFillStyle',10,'imageRatio',11,'layout',12,'list',13,'moreUrl',14,'openSwipePagination',15,'pageData',16,'pageMargin',17,'pageRandomNumber',18,'pageUtils',19,'redirectType',20,'showBuyButton',21,'showCountDown',22,'showGrouponNum',23,'showMoreButton',24,'showOriginPrice',25,'showPrice',26,'showSubTitle',27,'showTitle',28,'sizeType',29,'skeletonNumber',30,'textAlignType',31,'textStyleType',32],[],e,s,gg)
_(h7Q,o8Q)
_(r,h7Q)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx64_63()
var o0Q=_mz(z,'b',['bind:load',0,'disabled',1,'finished',1,'loading',2],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,4,e,s,gg)){lAR.wxVkey=1
var aBR=_mz(z,'a',['appId',5,'bind:buy',1,'bind:item-click',2,'bind:load-more',3,'borderRadiusType',4,'buttonText',5,'buyButtonType',6,'extraData',7,'goodsMargin',8,'id',9,'imageFillStyle',10,'imageRatio',11,'layout',12,'list',13,'openSwipePagination',14,'pageData',15,'pageMargin',16,'pageRandomNumber',17,'redirectType',18,'showBuyButton',19,'showCountDown',20,'showOriginPrice',21,'showPrice',22,'showStockNum',23,'showSubTitle',24,'showTitle',25,'sizeType',26,'skeletonNumber',27,'textAlignType',28,'textStyleType',29],[],e,s,gg)
_(lAR,aBR)
}
lAR.wxXCkey=1
lAR.wxXCkey=3
_(r,o0Q)
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx64_64()
var eDR=_v()
_(r,eDR)
if(_oz(z,0,e,s,gg)){eDR.wxVkey=1
var bER=_mz(z,'a',['class',1,'controlled',1,'countdownData',2,'customClass',3,'pageUtils',4,'timeSeparator',5,'type',6],[],e,s,gg)
_(eDR,bER)
}
eDR.wxXCkey=1
eDR.wxXCkey=3
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx64_65()
var xGR=_v()
_(r,xGR)
if(_oz(z,0,e,s,gg)){xGR.wxVkey=1
var oHR=_n('view')
_rz(z,oHR,'class',1,e,s,gg)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,2,e,s,gg)){fIR.wxVkey=1
var cJR=_v()
_(fIR,cJR)
if(_oz(z,3,e,s,gg)){cJR.wxVkey=1
var hKR=_mz(z,'a',['bg',4,'border',1,'class',2,'innerStyle',3,'reverseGradient',4],[],e,s,gg)
var oLR=_mz(z,'a',['bg',9,'customClass',1,'gradient',2,'gradientDeg',3,'innerStyle',4,'twillGradient',5],[],e,s,gg)
_(hKR,oLR)
_(cJR,hKR)
}
var cMR=_n('view')
_rz(z,cMR,'class',15,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,16,e,s,gg)){oNR.wxVkey=1
var aPR=_v()
_(oNR,aPR)
if(_oz(z,17,e,s,gg)){aPR.wxVkey=1
var tQR=_mz(z,'a',['color',18,'customClass',1],[],e,s,gg)
_(aPR,tQR)
}
aPR.wxXCkey=1
aPR.wxXCkey=3
}
var lOR=_v()
_(cMR,lOR)
if(_oz(z,20,e,s,gg)){lOR.wxVkey=1
var eRR=_mz(z,'a',['color',21,'innerStyle',1],[],e,s,gg)
_(lOR,eRR)
}
oNR.wxXCkey=1
oNR.wxXCkey=3
lOR.wxXCkey=1
lOR.wxXCkey=3
_(fIR,cMR)
cJR.wxXCkey=1
cJR.wxXCkey=3
}
else{fIR.wxVkey=2
var bSR=_mz(z,'b',['rectStyle',24,'type',1],[],e,s,gg)
_(fIR,bSR)
}
fIR.wxXCkey=1
fIR.wxXCkey=3
fIR.wxXCkey=3
_(xGR,oHR)
}
xGR.wxXCkey=1
xGR.wxXCkey=3
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
d_[x[65]]["limitdiscount"]=function(e,s,r,gg){
var z=gz$gwx64_66()
var b=x[65]+':limitdiscount'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml"],"",1)
if(p_[b]){_wl(b,x[65]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,11,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',12,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'c',['goodsInfo',14,'infoData',1,'layout',2,'pageData',3,'pageUtils',4],[],e,s,gg)
_(oD,fE)
}
var cF=_mz(z,'a',['appId',19,'bind:buy',1,'bind:item-click',2,'bind:load-more',3,'borderRadiusType',4,'extraData',5,'goodsMargin',10,'id',11,'imageFillStyle',12,'imageRatio',13,'infoData',14,'layout',15,'list',16,'openSwipePagination',17,'pageData',18,'pageMargin',19,'pageUtils',20,'redirectType',21,'showOriginPriceByGoodsInfo',22,'sizeType',23,'skeletonNumber',24,'swipeLoadMaxTimes',25],['wx-buy-button',6,'wx-goods-item-expand',7,'wx-goods-item-price',8,'wx-goods-item-tag-info',9],e,s,gg)
_(xC,cF)
oD.wxXCkey=1
oD.wxXCkey=3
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
var m65=function(e,s,r,gg){
var z=gz$gwx64_66()
var xUR=_v()
_(r,xUR)
if(_oz(z,0,e,s,gg)){xUR.wxVkey=1
var oVR=_v()
_(xUR,oVR)
var fWR=_oz(z,2,e,s,gg)
var cXR=_gd(x[65],fWR,e_,d_)
if(cXR){
var hYR=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oVR.wxXCkey=3
cXR(hYR,hYR,oVR,gg)
gg.f=cur_globalf
}
else _w(fWR,x[65],1,48)
}
else{xUR.wxVkey=2
var oZR=_mz(z,'g',['bind:load',4,'disabled',1,'finished',2,'loading',3],[],e,s,gg)
var c1R=_v()
_(oZR,c1R)
var o2R=_oz(z,9,e,s,gg)
var l3R=_gd(x[65],o2R,e_,d_)
if(l3R){
var a4R=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
c1R.wxXCkey=3
l3R(a4R,a4R,c1R,gg)
gg.f=cur_globalf
}
else _w(o2R,x[65],1,390)
_(xUR,oZR)
}
xUR.wxXCkey=1
xUR.wxXCkey=3
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx64_67()
var e6R=_n('view')
_rz(z,e6R,'class',0,e,s,gg)
var b7R=_v()
_(e6R,b7R)
if(_oz(z,1,e,s,gg)){b7R.wxVkey=1
}
var o8R=_mz(z,'a',['bind:click',2,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(e6R,o8R)
b7R.wxXCkey=1
_(r,e6R)
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx64_68()
var o0R=_mz(z,'a',['appId',0,'bind:ended',1,'bind:pause',1,'bind:play',2,'bind:timeupdate',3,'coverUrl',4,'customUrl',5,'kdtId',6,'multiSize',7,'openId',8,'pagePadding',9,'progressBar',10,'sourceFrom',11,'style',12,'videoChamfer',13,'videoId',14,'videoKdtId',15],[],e,s,gg)
_(r,o0R)
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx64_69()
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx64_70()
var hCS=_n('view')
_rz(z,hCS,'class',0,e,s,gg)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,1,e,s,gg)){oDS.wxVkey=1
var cES=_mz(z,'a',['bind:item-click',2,'isLiving',1,'liveInfo',2,'opt',3],[],e,s,gg)
_(oDS,cES)
}
else if(_oz(z,6,e,s,gg)){oDS.wxVkey=2
var oFS=_mz(z,'b',['bannerId',7,'liveNoticeInfo',1,'opt',2,'themeColors',3],[],e,s,gg)
_(oDS,oFS)
}
else if(_oz(z,11,e,s,gg)){oDS.wxVkey=3
var lGS=_mz(z,'a',['bind:item-click',12,'isLiving',1,'liveInfo',2,'opt',3],[],e,s,gg)
_(oDS,lGS)
}
oDS.wxXCkey=1
oDS.wxXCkey=3
oDS.wxXCkey=3
oDS.wxXCkey=3
_(r,hCS)
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx64_71()
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx64_72()
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx64_73()
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/async-usecenter/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/button/index.wxml'] = [$gwx64, './packages/async-usecenter/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/button/index.wxml'] = $gwx64( './packages/async-usecenter/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'] = [$gwx64, './packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'] = $gwx64( './packages/async-usecenter/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/async-usecenter/common/components/loadmore/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/common/components/loadmore/index.wxml'] = [$gwx64, './packages/async-usecenter/common/components/loadmore/index.wxml'];else __wxAppCode__['packages/async-usecenter/common/components/loadmore/index.wxml'] = $gwx64( './packages/async-usecenter/common/components/loadmore/index.wxml' );
		__wxAppCode__['packages/async-usecenter/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/common/components/theme-view/index.wxml'] = [$gwx64, './packages/async-usecenter/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/async-usecenter/common/components/theme-view/index.wxml'] = $gwx64( './packages/async-usecenter/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/external-sku/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/components/feature-sku/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/external-sku/index.wxml'] = [$gwx64, './packages/async-usecenter/components/external-sku/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/external-sku/index.wxml'] = $gwx64( './packages/async-usecenter/components/external-sku/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/form-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/form-button/index.wxml'] = [$gwx64, './packages/async-usecenter/components/form-button/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/form-button/index.wxml'] = $gwx64( './packages/async-usecenter/components/form-button/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/guang/live-status/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/guang/live-status/index.wxml'] = [$gwx64, './packages/async-usecenter/components/guang/live-status/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/guang/live-status/index.wxml'] = $gwx64( './packages/async-usecenter/components/guang/live-status/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/recommend-goods/index.json'] = {"component":true,"usingComponents":{"a":"../recommend/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = [$gwx64, './packages/async-usecenter/components/recommend-goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = $gwx64( './packages/async-usecenter/components/recommend-goods/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/tag/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'] = [$gwx64, './packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'] = $gwx64( './packages/async-usecenter/components/recommend/components/ump-tags/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../showcase/title/index","b":"../../../async-minor/components/showcase/captain-components/recommend/index","c":"../../../async-main/components/feature-sku/index","d":"./components/ump-tags/index","e":"../../../async-minor/components/showcase/captain-components/list/index","_":"../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true},"componentPlaceholder":{"b":"_","c":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = [$gwx64, './packages/async-usecenter/components/recommend/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = $gwx64( './packages/async-usecenter/components/recommend/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/audio/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/audio/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/audio/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/audio/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/audio/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/audio/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.json'] = {"component":true,"usingComponents":{"a":"../search/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/image/index.json'] = {"component":true,"usingComponents":{"a":"../../../../common/components/theme-view/index","b":"/packages/async-minor/components/showcase/captain-components/navigator/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/image/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/captain-components/image/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/image/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/captain-components/image/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/captain-components/search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/captain-components/search/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/column/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/column/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/column/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/column/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/column/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/content/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/content/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/content/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/content/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/content/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/coupon/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/dialog/index","b":"../../../@vant/weapp/dist/button/index","c":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/coupon/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/coupon/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/coupon/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/coupon/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/course-group/index.json'] = {"component":true,"onReachBottomDistance":50,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/edu-goods/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/course-group/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/course-group/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/course-group/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/course-group/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/course/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/knowledge-goods/index","b":"../../form-button/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/course/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/course/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/course/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/course/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/cube/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/navigator/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/cube/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/cube/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/cube/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/cube/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../recommend/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/goods-recommend/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/goods-recommend/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/goods-recommend/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/goods-recommend/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"/packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index","c":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index","d":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index","e":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","c":"_","d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/goods/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/goods/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/goods/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/guang-live/index.json'] = {"component":true,"usingComponents":{"a":"../../guang/live-status/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/guang-live/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/guang-live/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/guang-live/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/guang-live/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/image/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/image/index","b":"/packages/async-main/@vant/weapp/dist/dialog/index","c":"../../../@vant/weapp/dist/button/index","d":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/image/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/image/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/image/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/image/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/line/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/line/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/line/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/line/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/line/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/link/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/link/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/link/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/link/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/link/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/live/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/live/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/live/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/live/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/live/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/member-goods/components/price-label/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/member-goods/components/price-label/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/member-goods/components/price-label/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/member-goods/components/price-label/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/member-goods/components/price-label/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/member-goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index","c":"./components/price-label/index","d":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/member-goods/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/member-goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/member-goods/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/member-goods/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/member/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/member/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/member/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/member/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/member/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index","b":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index","c":"../../../../../common/components/theme-view/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/loadmore/index","b":"../goods/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/index.json'] = {"component":true,"usingComponents":{"a":"./components/nav/index","b":"./components/group-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/new-tag-list-left/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/new-tag-list-left/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/new-tag-list-left/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.json'] = {"component":true,"usingComponents":{"a":"../shopnote-thumb-view/index","b":"../shopnote-morebutton/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.json'] = {"component":true,"usingComponents":{"a":"../shopnote-thumb-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.json'] = {"component":true,"usingComponents":{"a":"../shopnote-thumb-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/note-card/index.json'] = {"component":true,"usingComponents":{"a":"./components/shopnote-common-top/index","b":"./components/shopnote-common-bottom/index","c":"./components/shopnote-common-layout/index","d":"./components/shopnote-list-hybrid/index","e":"./components/shopnote-detail-list/index","f":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/note-card/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/note-card/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/note-card/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/note-card/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/notice/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/notice-bar/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/notice/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/notice/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/notice/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/notice/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/official-account/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/official-account/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/official-account/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/official-account/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/official-account/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/offline-shop-info/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/offline-shop-info/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/offline-shop-info/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/offline-shop-info/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/offline-shop-info/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/oriented-poster/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/oriented-poster/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/oriented-poster/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/oriented-poster/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/oriented-poster/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","b":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"./components/goods-item-price/index","c":"./components/goods-item-tag-info/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/period-buy/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/period-buy/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/points-goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/points-goods/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/points-goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/points-goods/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/points-goods/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/rich-text/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/rich-text/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/search/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/goods-search/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/search/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/search/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/search/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/social-fans/index.json'] = {"component":true,"usingComponents":{"a":"../official-account/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/social-fans/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/social-fans/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/social-fans/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/social-fans/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/store/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../@vant/weapp/dist/tag/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/store/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/store/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/store/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/store/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/storeinfo/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/storeinfo/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/storeinfo/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/storeinfo/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/storeinfo/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/tag-list-top/index","b":"./tab-list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/tag-list-top/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/tag-list-top/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods/index","b":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/text/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-minor/components/showcase/captain-components/navigator/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/text/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/text/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/text/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/text/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/title-text/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/navigator/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/title-text/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/title-text/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/title-text/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/title-text/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/title/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/navigator/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/title/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/title/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/title/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/title/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-bargain/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/bargain/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-bargain/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-bargain/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-bargain/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-bargain/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-groupon/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/groupon/index","b":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-groupon/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-groupon/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-groupon/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-groupon/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-seckill/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/seckill/index","b":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-seckill/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-seckill/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-seckill/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-seckill/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","b":"/packages/async-minor/components/showcase/captain-components/skeleton/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"./components/goods-item-expand/index","c":"./components/countdown-banner/index","d":"/packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index","e":"/packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index","f":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index","g":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","d":"_","e":"_","f":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/ump-timelimited-discount/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/unicashier/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/button/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/unicashier/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/unicashier/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/unicashier/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/unicashier/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/video-plugin/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-video/components/showcase-video/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/video-plugin/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/video-plugin/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/video-plugin/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/video-plugin/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/white/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/white/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/white/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/white/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/white/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/index.json'] = {"component":true,"usingComponents":{"a":"./live-item/index","b":"./reserve-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/wxvideo-live/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/wxvideo-live/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.wxml' );
		__wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.wxml'] = [$gwx64, './packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.wxml'] = $gwx64( './packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.wxml' );
		__wxAppCode__['packages/async-usecenter/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/index.wxml'] = [$gwx64, './packages/async-usecenter/index.wxml'];else __wxAppCode__['packages/async-usecenter/index.wxml'] = $gwx64( './packages/async-usecenter/index.wxml' );
	
	define("packages/async-usecenter/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[15],exports.modules={"/pT6":function(e,t,r){var n=r("jA1y");t.a={getPosters:function(e){return Object(n.c)({path:"/wscshop/showcase/orientedposter/list.json",origin:"h5",data:e})}}},"1q7S":function(e,t,r){r.d(t,"a",function(){return i});var n=r("jA1y");function i(){return Object(n.c)({path:"/wscdeco/jump-logic.json"})}},"1xMm":function(e,t,r){r.d(t,"b",function(){return i}),r.d(t,"a",function(){return a});var n=r("jA1y"),i=e=>Object(n.c)({path:"wscshop/ump/helpcut/getHelpcutListJsonByActivityIds.json",origin:"h5",data:e}),a=e=>Object(n.c)({path:"wscshop/ump/helpcut/getHelpcutListJsonBySortField.json",origin:"h5",data:e})},"34aL":function(e,t,r){r.d(t,"b",function(){return s}),r.d(t,"a",function(){return l});var n=r("jjul"),i=r("tuFO"),a=r.n(i),o=r("w2Y9"),c=r.n(o),s=e=>{var{code:t="",msg:r=""}=e;if(t&&!(+t<1e4)){var n="";switch(+e.code){case 160700509:n="已抢光";break;case 160700510:n="已失效";break;default:n=r||"领取失败";}wx.showModal({title:"提示",content:n,showCancel:!1})}},l=e=>{var{guide_type:t,guide_target_alias:r,redirectUrl:i,kdtId:o}=e,s="",l="",u="";return t===n.b.FreeMember?(s=a()(c.a.add("/wscuser/levelcenter/fill",{kdt_id:o,alias:r,fromScene:"complete",guideType:"coupon",redirectUrl:i}),"h5",o),u="/pages/common/webview-page/index?src="+encodeURIComponent(s),l="注册会员"):t===n.b.PaidMember?(s=c.a.add("https://cashier.youzan.com/pay/wscuser_paylevel",{kdt_id:o,alias:r,guideType:"coupon",redirectUrl:i}),u=c.a.add("/packages/shop/levelcenter/plus/index",{kdt_id:o,alias:r,guideType:"coupon",redirectUrl:i}),l="开通会员"):t===n.b.BenefitCard&&(s=a()(c.a.add("/wscuser/scrm/benefitcard",{kdt_id:o,card_alias:r,shopAutoEnter:1,guideType:"coupon",redirectUrl:i}),"h5",o),u=c.a.add("/packages/card/detail/index",{kdt_id:o,alias:r,shopAutoEnter:1,guideType:"coupon",redirectUrl:i}),l="立即开卡"),{weappUrl:u,confirmButtonText:l}}},"3DRa":function(e,t,r){t.__esModule=!0;var n=function(e){return"[object Object]"===Object.prototype.toString.call(e)},i=function(e){return"[object Array]"===Object.prototype.toString.call(e)};t.mapKeysToCamelCase=function e(t){if(null===t)return null;if(t!=t)return NaN;if(n(t)){var r={};for(var a in t){var o=a.replace(/\_+[a-zA-Z0-9]/g,function(e,t){return t?e.substr(-1).toUpperCase():e}),c=t[a];r[o]=e(c)}return r}if(i(t)){var s=[];return t.forEach(function(t,r){return s[r]=e(t)}),s}return t};t.isUndefined=function(e){return"[object Undefined]"===Object.prototype.toString.call(e)},t.isObject=n,t.isArray=i,t.isNumber=function(e){return"[object Number]"===Object.prototype.toString.call(e)},t.isString=function(e){return"[object String]"===Object.prototype.toString.call(e)};t.defaultConverter=function(e){return e}},"45Dc":function(e,t,r){r.d(t,"a",function(){return i});var n=r("jA1y"),i=e=>new Promise(t=>{Object(n.b)({api:"youzan.ump.scanreduce.byqrcode/1.0.0/get",data:e,success:e=>{t(e)}})})},"5OfT":function(e,t,r){r.d(t,"a",function(){return i});var n=r("jA1y"),i=e=>Object(n.c)({path:"/wscshop/ump/memberGoods/list.json",data:e})},"7QrE":function(e,t,r){t.__esModule=!0;var n=r("3DRa");t.default=function(e){var t=e.type,r=e.goods,i=e.size,a=e.buy_btn_type,o=e.show_buy_btn,c=e.show_title,s=e.show_desc,l=e.hide_goods_end,u=e.show_all,p=e.is_preview,d=void 0!==p&&p,g=e.image_fill_style,f=void 0===g?"2":g,h=e.ratio,b=void 0===h?"1,1":h,m=r.map(function(e){return(0,n.mapKeysToCamelCase)(e)}),y=e.source||e.goods_source;return{type:t,isPreview:d,ratio:b,goodsList:m,size:+i,buyBtnType:+a,showTitle:+c,showBuyBtn:+o,showDesc:+s,hideGoodsEnd:+l,isShowViewMore:!!+u&&0==+y,imageFillStyle:+f}}},"94rf":function(e,t,r){r.d(t,"a",function(){return o});var n=r("Fcif"),i=r("jA1y"),a=r("vKc2"),o=e=>{var{intelligentSortConfig:t={},templateId:r,showSoltOutDisplay:o}=e;return t.showIntelligentSort!==a.d.SHOW_INTELLIGENT_SORT.OPEN&&o!==a.k.OPEN||+e.goodsFrom!==a.b.GOODS?(1658===r&&(e.needCustomerDiscount=!0),delete e.templateId,delete e.intelligentSortConfig,delete e.allGoodsIds,delete e.showSoltOutDisplay,function(e){return Object(i.c)({path:"/wscshop/showcase/goodsList.json",data:Object(n.a)({},e,{isShowPeriod:1})})}(e)):(e.intelligentSortConfig=JSON.stringify(e.intelligentSortConfig),void 0===o&&delete e.showSoltOutDisplay,function(e){return Object(i.c)({path:"/wscshop/showcase/intelligentSortGoodsList.json",data:Object(n.a)({},e,{isShowPeriod:1})})}(e))}},"9xLq":function(e,t,r){r.d(t,"a",function(){return n}),r.d(t,"b",function(){return i});var n=10,i={BIG:0,SMALL:1,SWIPE:2,HYBIRD:3,LIST:4,WATERFALL:5}},AxDv:function(e,t,r){r.d(t,"b",function(){return n}),r.d(t,"a",function(){return i});var n={p:"margin: 0 0 1em;",div:"margin: 0; padding: 0;",h1:"font-size: 2em; margin: .67em 0; font-weight: bolder;",h2:"font-size: 18px; line-height: 22px; font-weight: bolder;",h3:"font-size: 15px; line-height: 18px; font-weight: bolder;",h4:"font-size: 15px;",h5:"font-size: 15px;",i:"font-style: italic;",cite:"font-style: italic;",em:"font-style: italic;",var:"font-style: italic;",address:"font-style: italic;",pre:"font-family: monospace; white-space: pre;",tt:"font-family: monospace;",code:"font-family: monospace; display: inline; background:#f5f5f5;",kbd:"font-family: monospace;",samp:"font-family: monospace;",big:"font-size: 1.17em;",small:"font-size: .83em;",sub:"font-size: .83em; vertical-align: sub;",sup:"font-size: .83em; vertical-align: super;",s:"text-decoration: line-through; display: inline;",strike:"text-decoration: line-through;",del:"text-decoration: line-through; display: inline;",strong:"display: inilne;",a:"color: deepskyblue; word-break: break-all; overflow: auto;",video:"text-align: center; margin: 10px 0;",img:"overflow: hidden; vertical-align: bottom; max-width: 100% !important; height: auto;",blockquote:"margin: 0 0 18px; padding: 0 0 0 15px; font-family:Courier, Calibri,\"宋体\"; border-left: 5px solid #eee;",ul:"margin: 20rpx 10rpx;",ol:"margin: 20rpx 10rpx;",li:"align-items: baseline; margin: 10rpx 0;",u:"text-decoration: underline;",hide:"display: none;",tr:"display: table-row;",th:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all; background:#f0f0f0;",td:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all;",figure:"overflow: hidden;",table:"table-layout: fixed; border-collapse: collapse; width: auto !important; display: table; margin: 0 auto; margin-bottom: 10px;",tbody:"display: table-row-group;"},i={section:"div",header:"div",footer:"div",article:"div",nav:"div",figure:"div",figcaption:"div",detail:"div",hgroup:"div",summary:"div",aside:"div",inherit:"div"}},FYwb:function(e,t,r){r.d(t,"b",function(){return i}),r.d(t,"a",function(){return n});var n=function(e){return"[object Undefined]"===Object.prototype.toString.call(e)},i=function e(t){if(null===t)return null;if(t!=t)return NaN;if(o=t,"[object Object]"===Object.prototype.toString.call(o)){var r={};for(var n in t){var i=n.replace(/\_+[a-zA-Z0-9]/g,function(e,t){return t?e.substr(-1).toUpperCase():e}),a=t[n];r[i]=e(a)}return r}var o;if(function(e){return"[object Array]"===Object.prototype.toString.call(e)}(t)){var c=[];return t.forEach(function(t,r){return c[r]=e(t)}),c}return t}},GgDx:function(e,t,r){var n=r("FYwb"),i=0,a=1,o=2,c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},s=function(e){var t=e.type,r=e.size,s=e.size_type,l=e.buy_btn,u=e.buy_btn_type,p=e.buy_btn_express,d=e.title,g=e.show_sub_title,f=void 0===g?1:g,h=e.price,b=void 0===h?1:h,m=e.goods,y=e.count_down,_=void 0===y?1:y,v=e.show_stock_num,w=void 0===v?1:v,O=e.display_scale,x=void 0===O?"0":O,j=e.button_text,S=e.image_fill_style,T=e.page_margin,k=void 0===T?15:T,A=e.goods_margin,E=void 0===A?10:A,P=e.text_align_type,L=void 0===P?"left":P,C=e.text_style_type,I=void 0===C?2:C,z=e.border_radius_type,N=void 0===z?1:z,D=e.is_preview,B=e.is_start,U=e.is_expired,R=e.show_progress_info,F=void 0===R?1:R,M=e.process_bar_type,G=void 0===M?1:M,q=e.origin_price,H=void 0===q?1:q,W=e.process_bar_num_type,K=void 0===W?1:W,Z=m.map(function(e){var t=Object(n.b)(e);return c({},t,{startAt:1e3*t.startAt,endAt:1e3*t.endAt})}),X=e.activity_status;return Object(n.a)(X)&&(X=B||U?U?o:a:i),{isPreview:D,activityStatus:X,type:t,buttonText:j,list:Z||[],layout:r?+r:0,sizeType:s?+s:0,showTitle:1==+d,showSubTitle:1==+f,showPrice:+b>0,showProgressInfo:1==+F,showBuyButton:1==+l,showOriginPrice:1==+H,showCountdown:1==+_,showStockNum:1==+w,buyButtonType:+u,buyBtnExpress:1==+p,imageRatio:+x,imageFillStyle:+S||2,pageMargin:+k,goodsMargin:+E,textAlignType:L,textStyleType:+I,processBarType:+G,processBarNumType:+K,borderRadiusType:+N}},l=function(e){var t=e.type,r=e.size,n=e.size_type,i=e.buy_btn,a=e.buy_btn_type,o=e.buy_btn_express,c=e.title,s=e.show_sub_title,l=void 0===s?1:s,u=e.price,p=void 0===u?1:u,d=e.goods,g=e.count_down,f=void 0===g?1:g,h=e.show_stock_num,b=void 0===h?1:h,m=e.display_scale,y=void 0===m?"0":m,_=e.button_text,v=e.image_fill_style,w=e.page_margin,O=void 0===w?15:w,x=e.goods_margin,j=void 0===x?10:x,S=e.text_align_type,T=void 0===S?"left":S,k=e.text_style_type,A=void 0===k?2:k,E=e.border_radius_type,P=void 0===E?1:E,L=e.is_preview,C=e.show_progress_info,I=void 0===C?1:C,z=e.process_bar_type,N=void 0===z?1:z,D=e.origin_price,B=void 0===D?1:D,U=e.process_bar_num_type,R=void 0===U?1:U;return{activityId:e.activity_id,isPreview:L,type:t,buttonText:_,goods:d,layout:r?+r:0,sizeType:n?+n:0,showTitle:1==+c,showSubTitle:1==+l,showPrice:+p>0,showProgressInfo:1==+I,showBuyButton:1==+i,showOriginPrice:1==+B,showCountdown:1==+f,showStockNum:1==+b,buyButtonType:+a,buyBtnExpress:1==+o,imageRatio:+y,imageFillStyle:+v||2,pageMargin:+O,goodsMargin:+j,textAlignType:T,textStyleType:+A,processBarType:+N,processBarNumType:+R,borderRadiusType:+P}},u=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e};var p={size_type:"0",page_margin:15,goods_margin:10,text_align_type:"left",text_style_type:"1",border_radius_type:"1",show_sub_title:"1",count_down:"1",price:"1",show_progress_info:"1",origin_price:"1",process_bar_type:"1",process_bar_num_type:"1",button_text:"立即抢购"},d=function(e){var t=e.v;if(2==+(void 0===t?1:t))return e;var r,n=e.ratio,i=e.show_title,a=e.show_time_limit,o=e.show_count_down,c=e.show_buy_btn,s=e.buy_btn_type,l=e.size,d=u({},p);return d.display_scale=function(e){return"3,2"===e?"0":"1"}(n),d.buy_btn_type="1"===(r=s)?"3":"2"===r?"4":"3"===r?"7":"8",d.title=i,d.show_progress_info=a,d.count_down=o,d.buy_btn=c,"0"===l&&(d.page_margin=10),"1"===l&&(d.display_scale="1"),"2"===l&&(d.size="3",d.page_margin=0),u({},e,d)};t.a={new2captain:s,old2new:d,newPolyFill:l}},Gr6b:function(e,t,r){r.d(t,"b",function(){return i}),r.d(t,"a",function(){return a});var n=r("jA1y"),i=e=>{var{id:t,kdtId:r}=e;return Object(n.c)({path:"/wscshop/showcase/multistore/detail.json",data:{id:t,kdt_id:r}})},a=e=>{var{id:t}=e;return Object(n.c)({path:"/wscdeco/decorate-api/getOfflineStoreInfo.json",data:{storeKdtId:t}})}},HTrZ:function(e,t,r){r.d(t,"a",function(){return i});var n=r("jA1y"),i=e=>Object(n.c)({path:"/wscshop/ump/periodBuy/periodBuyList.json",data:e})},KLQK:function(e,t,r){r.d(t,"a",function(){return j});var n=r("a1Mm");var i={strDiscode:function(e){return e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=(e=e.replace(/&nbsp;/g," ")).replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,t){return new RegExp("^//").test(e)&&(e=t+":"+e),e}},a=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,o=/^<\/([-A-Za-z0-9_]+)[^>]*>/,c=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,s=f("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),l=f("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),u=f("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),p=f("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),d=f("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),g=f("wxxxcode-style,script,style,view,scroll-view,block");function f(e){for(var t={},r=e.split(","),n=0;n<r.length;n++)t[r[n]]=!0;return t}var h=function(e,t){var r,n,i,f=[],h=e;for(f.last=function(){return this[this.length-1]};e;){if(n=!0,f.last()&&g[f.last()])e=e.replace(new RegExp("([\\s\\S]*?)</"+f.last()+"[^>]*>"),function(e,r){return r=r.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),t.chars&&t.chars(r),""}),y("",f.last());else if(0==e.indexOf("<!--")?(r=e.indexOf("-->"))>=0&&(t.comment&&t.comment(e.substring(4,r)),e=e.substring(r+3),n=!1):0==e.indexOf("</")?(i=e.match(o))&&(e=e.substring(i[0].length),i[0].replace(o,y),n=!1):0==e.indexOf("<")&&(i=e.match(a))&&(e=e.substring(i[0].length),i[0].replace(a,m),n=!1),n){r=e.indexOf("<");for(var b="";0===r;)b+="<",r=(e=e.substring(1)).indexOf("<");b+=r<0?e:e.substring(0,r),e=r<0?"":e.substring(r),t.chars&&t.chars(b)}if(e==h)throw"Parse Error: "+e;h=e}function m(e,r,n,i){if(r=r.toLowerCase(),l[r])for(;f.last()&&u[f.last()];)y("",f.last());if(p[r]&&f.last()==r&&y("",r),(i=s[r]||!!i)||f.push(r),t.start){var a=[];n.replace(c,function(e,t){var r=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:d[t]?t:"";a.push({name:t,value:r,escaped:r.replace(/(^|[^\\])"/g,"$1\\\"")})}),t.start&&t.start(r,a,i)}}function y(e,r){if(r){r=r.toLowerCase();for(n=f.length-1;n>=0&&f[n]!=r;n--);}else var n=0;if(n>=0){for(var i=f.length-1;i>=n;i--)t.end&&t.end(f[i]);f.length=n}}y()},b="",m="",y={},_=(x("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),x("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),v=x("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),w=x("a,abbr,b,blockquote,br,code,col,colgroup,dd,del,div,dl,dt,em,fieldset,h1,h2,h3,h4,h5,h6,hr,i,img,ins,label,legend,li,ol,p,q,span,strong,sub,sup,table,tbody,td,tfoot,th,thead,tr,ul"),O=x("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");x("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),x("wxxxcode-style,script,style,view,scroll-view,block");function x(e){for(var t={},r=e.split(","),n=0;n<r.length;n++)t[r[n]]=!0;return t}function j(e,t){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=i.strDiscode(e);var r=[],a={node:t,nodes:[],images:[],imageUrls:[]},o=0;return h(e,{start(e,c,s){w[e]||(e=_[e]?"div":"span");var l,u={tag:e,node:"element"};0===r.length?(u.index=o.toString(),o+=1):(void 0===(l=r[0]).nodes&&(l.nodes=[]),u.index=l.index+"."+l.nodes.length);if(_[e]?u.tagType="block":v[e]?u.tagType="inline":O[e]&&(u.tagType="closeSelf"),0!==c.length?u.attr=c.reduce((e,t)=>{var r=t.name,n=t.value;return"class"==r&&(u.classStr=n),"style"==r&&(u.styleStr=n),e[r]?Array.isArray(e[r])?e[r].push(n):e[r]=[e[r],n]:e[r]=n,e},{}):u.attr=u.attr||{},"img"===u.tag){u.imgIndex=a.images.length;var p=u.attr.src||"";""==p[0]&&p.splice(0,1),p=i.urlToHttpUrl(p,"https"),u.attr.src=Object(n.a)(p,"!730x0.jpg"),u.from=t,a.images.push(u),a.imageUrls.push(p)}if("font"===u.tag){var d=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],g={color:"color",face:"font-family",size:"font-size"};for(var f in u.attr.style||(u.attr.style=[]),u.styleStr||(u.styleStr=""),g)if(u.attr[f]){var h="size"===f?d[u.attr[f]-1]:u.attr[f];u.attr.style.push(g[f]),u.attr.style.push(h),u.styleStr+=g[f]+": "+h+";"}}("source"===u.tag&&(a.source=u.attr.src),s)?(void 0===(l=r[0]||a).nodes&&(l.nodes=[]),l.nodes.push(u)):r.unshift(u)},end(e){var t=r.shift();if(t.tag,"video"===t.tag&&a.source&&(t.attr.src=a.source,delete a.source),0===r.length)a.nodes.push(t);else{var n=r[0];void 0===n.nodes&&(n.nodes=[]),n.nodes.push(t)}},chars(e){var t={node:"text",text:e,textArray:S(e)};if(0===r.length)t.index=o.toString(),o+=1,a.nodes.push(t);else{var n=r[0];void 0===n.nodes&&(n.nodes=[]),t.index=n.index+"."+n.nodes.length,n.nodes.push(t)}},comment(e){}}),a}function S(e){var t=[];if(0==b.length||!y)return(o={node:"text"}).text=e,n=[o];e=e.replace(/\[([^\[\]]+)\]/g,":$1:");for(var r=new RegExp("[:]"),n=e.split(r),i=0;i<n.length;i++){var a=n[i],o={};y[a]?(o.node="element",o.tag="emoji",o.text=y[a],o.baseSrc=m):(o.node="text",o.text=a),t.push(o)}return t}},KxQo:function(e,t,r){r.d(t,"a",function(){return n}),r.d(t,"b",function(){return i});var n={f:"decorate~plugin",uc:"decorate~plugin_user_center",t:"decorate~plugin_goods_group",seckg:"decorate~plugin_seckill_goods",ag:"decorate~plugin_all_goods",g:"decorate~plugin_goods_detail"},i={1:"decorate~view",2:"decorate~buy",3:"decorate~refer"}},O09k:function(e,t,r){function n(e){var t=wx.getStorageSync("channelsLiveInfo")||"";if(!t)return!1;var{feedId:r,nonceId:n}=JSON.parse(t);return wx.openChannelsLive&&wx.openChannelsLive({feedId:r,nonceId:n,finderUserName:e}),!0}r.d(t,"a",function(){return n})},PVBr:function(e,t,r){var n=r("Fcif"),i=r("7WUL"),a=r("hIZB"),o=r("fZnw"),c=getApp();t.a=Behavior({methods:{navigateIncludeShelf(e,t){void 0===t&&(t={});var{link_type:r,link_url:n}=e;[i.d.SELF,i.d.TAKEOUT].indexOf(r)>-1?(c.globalData.shelfParams={mode:i.e[r]},this.navigateToShelfOrderPage(n)):[i.d.SCAN_GO,i.d.FREE_GO].indexOf(r)>-1?wx.navigateTo({url:"/"+n}):(this.logTab(r,t),Object(a.a)(r,e,t))},replaceOldShelfPath:e=>e.replace("/retail/goods-shelf","/retail-shelf/shelf"),navigateToShelfOrderPage(e){Object(o.a)(wx.getSetting)().then(t=>{var r=t.authSetting["scope.userLocation"];void 0===r||!0===r?wx.getLocation({type:"gcj02",fail:()=>{this.triggerEvent("showAuthDialog")},success:()=>{wx.navigateTo({url:"/"+e})}}):!1===r&&wx.navigateTo({url:"/"+e})})},logTab(e,t){if(["shopnote","usercenter","cart","homepage"].some(t=>t===e)){var r={et:"click",ei:"click_content",en:"组件点击",params:Object(n.a)({},t)};c.logger.log(r)}}}})},PsFU:function(e,t,r){var n=r("+I+c"),i=["numberKeys","booleanKeys"],a=function(e,t){return void 0===t&&(t=!0),r=>{var n,i=Array.isArray(e),o="object"==typeof e?Object.keys(e):[];if(i&&e.length>0)n=[];else{if(!(o.length>0))return e;n={}}return(i?e:o.map(t=>[t,e[t]])).reduce((e,n,o)=>{i||(o=n[0],n=n[1]),t&&(n=a(n)(r));var{key:c=o,value:s=n}=r({key:o,value:n})||{};return e[c]=s,e},n)}};t.a=function(e,t){void 0===e&&(e={});var r=void 0===t?{}:t,{numberKeys:o=[],booleanKeys:c=[]}=r,s=Object(n.a)(r,i);return a(e)(e=>{var{key:t,value:r}=e;return"string"==typeof t&&(t=t.replace(/_[a-z]/g,e=>e[1].toUpperCase())),"function"==typeof s[t]?r=s[t](r):o.indexOf(t)>-1?r=+r:c.indexOf(t)>-1&&(r=!!+r),{key:t,value:r}})}},QJPN:function(e,t,r){var n=r("CUfo");r.d(t,"a",function(){return n.a})},RuCO:function(e,t,r){r.d(t,"a",function(){return i});var n=r("jA1y"),i=e=>Object(n.c)({path:"wscshop/ump/seckill/seckillList.json",origin:"h5",data:e})},S1Ow:function(e,t,r){r.d(t,"b",function(){return n}),r.d(t,"c",function(){return i}),r.d(t,"a",function(){return a});var n=100,i=30,a=54},V6ql:function(e,t,r){var n=getApp();t.a={getHotWords:()=>n.request({path:"/wscdeco/decorate/search-page/hot-words.json"})}},WEVV:function(e,t,r){var n=r("Xq7Z");t.a=Behavior({methods:{getPageSize:e=>+e===n.g.THREE||+e===n.g.HYBRID?15:10,checkIsSwipeLayout:e=>+e===n.g.SWIPE,getSkeletonNumber:e=>+e===n.g.THREE||+e===n.g.HYBRID||+e===n.g.SWIPE?3:+e===n.g.BIG?1:2}})},Y5TF:function(e,t,r){r.d(t,"a",function(){return u});var n=0,i=1,a=1,o=2,c=0,s=2,l=0,u={wrapClass(){var{templateType:e,align:t,title:r,showDivider:n}=this.data;return"\n      cap-title-text-wrap\n      cap-title-text-wrap--"+["left","center","right"][t]+"\n      "+(e===i||r?"":"cap-title-text-wrap--no-title")+"\n      "+(e!==i&&n?"cap-title-text-wrap--has-divider":"")+"\n    "},isWx(){return this.data.templateType===i},isWxFollow(){return this.data.wxLinkType===l},showSub(){var{templateType:e,desc:t,wxDate:r,wxAuthor:a,wxLinkTitle:o}=this.data;return e===n&&t||e===i&&(r||a||o)},showLinkText(){return this.data.linkStyle!==s},showLinkArrow(){return this.data.linkStyle!==c},onlyLinkText(){return this.data.linkStyle===c},alignRight(){return this.data.align===o},linkHeightStyle(){var{align:e,title:t,desc:r,titleSize:n,descSize:i}=this.data;return e===a?"":t?"height: "+1.375*n+"px":r?"height: "+1.375*i+"px":""},titleFontStyle(){var{titleSize:e,titleWeight:t,titleColor:r}=this.data;return"font-size: "+e+"px; font-weight: "+(500===t?700:t)+"; color: "+r},descFontStyle(){var{descSize:e,descWeight:t,descColor:r}=this.data;return"font-size: "+e+"px; font-weight: "+t+"; color: "+r}}},ZnHA:function(e,t,r){r.d(t,"a",function(){return n}),r.d(t,"c",function(){return i}),r.d(t,"e",function(){return a}),r.d(t,"b",function(){return o}),r.d(t,"d",function(){return c}),r.d(t,"f",function(){return s});var n={NOT_START:0,START:1,END:2},i={discount:2,amount:3},a=5,o="限时折扣",c={LIVE:90001,CONTENT:90002,COLUMN:90003,COURSE:10007},s=2;new Array(s).fill({skeleton:!0})},bFGq:function(e,t,r){r.d(t,"a",function(){return a});var n=r("Fcif"),i=r("jA1y"),a=(getApp().request,e=>Object(i.c)({path:"/wscshop/goods/goodsByTagAlias.json",data:Object(n.a)({},e,{isShowPeriod:1})}))},bdZr:function(e,t,r){r.d(t,"a",function(){return n}),r.d(t,"b",function(){return i});var n=/^http[s]?:\/\//,i="0"},cLHq:function(e,t,r){var n=r("Fcif"),i=r("jA1y");t.a={getList:function(e){return Object(i.c)({path:"/wscshop/showcase/pointsGoods/getList.json",data:Object(n.a)({},e,{isWeappCardSupport:1})})},getListById:function(e){return Object(i.c)({path:"/wscshop/showcase/pointsGoods/getListById.json",data:Object(n.a)({},e,{isWeappCardSupport:1})})}}},dzZd:function(e,t,r){r.d(t,"a",function(){return a});var n=r("Fcif"),i=r("jA1y"),a=(e,t)=>Object(i.c)({path:t?"/wscshop/showcase/goods/allGoods.json":"/wscshop/goods/goodsByTagAlias.json",data:t?e:Object(n.a)({},e,{isShowPeriod:1})})},e9ro:function(e,t,r){r.d(t,"a",function(){return a});var n=r("Fcif"),i=r("jA1y"),a=e=>Object(i.c)({path:"wscshop/ump/limitDiscount/limitDiscountList.json",origin:"h5",data:Object(n.a)({},e,{eduLimitdiscountWeapp:1,json:1})})},euGD:function(e,t,r){r.d(t,"i",function(){return n}),r.d(t,"c",function(){return i}),r.d(t,"g",function(){return a}),r.d(t,"h",function(){return o}),r.d(t,"e",function(){return c}),r.d(t,"f",function(){return s}),r.d(t,"d",function(){return l}),r.d(t,"a",function(){return u}),r.d(t,"b",function(){return p});var n={group:"1",official:"2"},i={default:"1",custom:"2"},a={WeiXin:"WeiXin",WeiXinGroup:"WeiXinGroup"},o=[1011,1047,1089,1038],c={member:"https://img01.yzcdn.cn/weapp/wsc/1c9OGo.png",group:"https://img01.yzcdn.cn/weapp/wsc/4RYyjww.png",official:"https://img01.yzcdn.cn/weapp/wsc/UJ60enB.png"},s={member:"点击添加微信",group:"点击加入微信群",official:"点击关注公众号"},l={member:"添加微信，获取更多优惠信息及服务",group:"加入微信群，获取更多优惠信息及服务",official:"关注公众号，获取更多优惠信息及服务"},u="/pages/home/dashboard/index",p="https://img01.yzcdn.cn/weapp/wsc/1fxuP9X.png"},gElC:function(e,t,r){var n=r("Fcif"),i=r("3tyi");t.a=Behavior({methods:{computeItemSoldout:e=>2==+e.soldStatus&&0!=+e.buyWay,computeInfoData(e){return Object(i.a)(e||this.data,"showTitle","showSubTitle","showPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType","isPlugin","showOriginPrice","showTags")},computeInfoItemData(e,t){var r={};r["infoData."+e]=t,this.setData(Object(n.a)({},r))}}})},jjul:function(e,t,r){r.d(t,"c",function(){return n}),r.d(t,"g",function(){return i}),r.d(t,"a",function(){return a}),r.d(t,"b",function(){return o}),r.d(t,"f",function(){return c}),r.d(t,"e",function(){return s}),r.d(t,"d",function(){return l});var n={1:"one",2:"two",3:"three",4:"swipe"},i={1:{1:"https://b.yzcdn.cn/public_files/8e46e87e7540fea1edf35bc7a128b03e.png",2:"https://b.yzcdn.cn/public_files/4b331cb62abe0ee779fdd36aa379ce6f.png",3:"https://b.yzcdn.cn/public_files/fee29048c599c581a923e6138c4a05e3.svg",4:"https://b.yzcdn.cn/public_files/b47cd3a49b7e407723f2f6b4d10d15cb.png",5:"https://b.yzcdn.cn/public_files/52172668e338ffd2d5b962d8b5043411.png",6:"https://b.yzcdn.cn/public_files/2caa957aa42433f3921dc497ca4a88d5.png"},2:{1:"https://b.yzcdn.cn/public_files/b9417dfa10326d7fb008f934eb3f5065.png",2:"https://b.yzcdn.cn/public_files/2d9ef7f2c67ba6271c07c559d5656d54.png",3:"https://b.yzcdn.cn/public_files/b9417dfa10326d7fb008f934eb3f5065.png",4:"https://b.yzcdn.cn/public_files/bf7e7af08bfc632c8ad55620c600c773.png",5:"https://b.yzcdn.cn/public_files/023bf33a26cc9d9149722a33f3792be8.png",6:"https://b.yzcdn.cn/public_files/19ee53aa7c85eec2f0f678cb9e0495a8.png"}},a={normal:{1:{3:20,4:20,5:20,6:17,7:17},2:{3:20,4:20,5:20,6:20,7:20},3:{3:20,4:20,5:20,6:17,7:15},4:{3:20,4:20,5:20,6:17,7:15}},6:{1:{3:26,4:24,5:20,6:18,7:16},2:{3:12,4:12,5:12,6:12,7:12},3:{3:18,4:16,5:16,6:14,7:14},4:{3:20,4:20,5:18,6:16,7:16}},7:{1:{3:28,4:28,5:28,6:28,7:28},2:{3:22,4:22,5:22,6:18,7:18},3:{3:20,4:20,5:18,6:16,7:16},4:{3:20,4:20,5:18,6:16,7:16}}},o={FreeMember:1,PaidMember:2,BenefitCard:3},c={openGuideDialog:1,guideResult:2},s={[o.FreeMember]:{et:"view",ei:"view_member_free_poster",en:"微页面-引导免费会员",params:{}},[o.PaidMember]:{et:"view",ei:"view_member_pay_poster",en:"微页面-引导付费会员",params:{}},[o.BenefitCard]:{et:"view",ei:"view_member_card_poster",en:"微页面-引导权益卡",params:{}}},l={[o.FreeMember]:{et:"click",ei:"click_member_free_poster",en:"微页面-点击免费会员引导",params:{}},[o.PaidMember]:{et:"click",ei:"click_member_pay_poster",en:"微页面-点击付费会员引导",params:{}},[o.BenefitCard]:{et:"click",ei:"click_member_card_poster",en:"微页面-点击权益卡引导",params:{}}}},l3jX:function(e,t,r){t.__esModule=!0;var n=a(r("7QrE")),i=a(r("rRUq"));function a(e){return e&&e.__esModule?e:{default:e}}t.default={new2captain:n.default,old2new:i.default}},nbTx:function(e,t,r){var n=r("FYwb"),i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},a=function(e){var t=i({},Object(n.b)(e));return i({},t,{layout:2==+t.size?3:+t.size,showSubTitle:"0"!==t.showStock,showPrice:"0"!==t.showExchangePoint,showBuyButton:"0"!==t.showBuyBtn,showAllBtn:"0"===t.goodsSource&&"1"===t.showAllBtn,imageFillStyle:+t.imageFillStyle})},o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e};t.a={new2captain:a,list2captain:function(e){return e.map(function(e){return o({},e,{image_url:e.thumb_url||"",imageUrl:e.thumb_url||"",remainPrice:e.remain_price||0,pointsPrice:e.points_price||0,sub_title:"剩余"+e.remain_num+"件",subTitle:"剩余"+e.remain_num+"件",customUnit:e.custom_unit||"",title:e.goods_name||"",alias:e.alias||"",url:e.link_url,pointsGoodsId:e.id,id:e.goods_id||""})})}}},pNNE:function(e,t,r){var n=r("jA1y");t.a={searchCoupons(e){var t;return t=e,Object.keys(t).forEach(e=>{""!==t[e]&&void 0!==t[e]||delete t[e]}),e=t,Object(n.c)({path:"/wscshop/ump/coupon/couponListV2.json",data:e})},searchPlatformCoupons:e=>Object(n.c)({path:"/wscdeco/ump/platformCoupon/couponList.json",data:e}),receiveCoupon:e=>Object(n.c)({path:"/wscshop/ump/coupon/takeCouponByAliasWithGuide.json",method:"POST",data:e}),fetchCouponGoodsLink:e=>Object(n.c)({path:"/wscump/coupon/coupon_use_redirect.json",data:e})}},pbLA:function(e,t,r){r.d(t,"a",function(){return n});var n={normal:0,coupon:1,card:2}},rRUq:function(e,t,r){t.__esModule=!0;var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},i=r("3DRa");t.default=function(e){var t=e.goods,r=void 0===t?[]:t,a=e.ratio,o=void 0===a?"1,1":a,c=e.image_fill_style,s=void 0===c?"1":c,l=function(e,t){var r={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}(e,["goods","ratio","image_fill_style"]);return r=r.map(function(e){e.skus,e.min_sku_description,e.min_sku_price;var t=e.image_url,r=e.goods_info;return(0,i.isUndefined)(r)&&t&&(e.goods_info={attachment_url:t}),(0,i.isUndefined)(e.skus)&&e.min_sku_description&&e.min_sku_price&&(e.skus=[{price:e.min_sku_price,description:e.min_sku_description}]),e}),n({goods:r,ratio:o,image_fill_style:s},l)}},tT6x:function(e,t,r){var n=r("Fcif"),i=r("taYb");t.a=e=>{var t,{type:r,size_type:a,buy_btn:o,show_buy_btn:c,buy_btn_type:s,buy_btn_express:l,title:u,show_title:p,show_sub_title:d=1,price:g=1,goods:f,show_stock_num:h=1,show_count_down:b=0,show_time_limit:m=0,image_fill_style:y,page_margin:_=15,goods_margin:v=10,text_align_type:w="left",text_style_type:O=1,border_radius_type:x=1,is_preview:j,is_start:S,is_expired:T,process_bar_type:k=1,process_bar_num_type:A=1,show_origin_price:E=1,goods_source:P=1,order_rule:L,isNew:C}=e,{size:I,button_text:z,display_scale:N}=e;t=c?c&&1==+c:1==+o;var D=s?+s:1,B=1==+l;return void 0!==L&&void 0===C&&(2==+I&&(I=3),0==+I&&(N=1),D=3,z="发起砍价"),{isPreview:j,type:r,buttonText:z,list:f.map(e=>{var t=i.a.toCamelCase(e);return Object(n.a)({},t,{startAt:t.startAt,endAt:t.endAt})})||[],layout:I?+I:0,sizeType:a?+a:0,showTitle:1==+u||1==+p,showSubTitle:1==+d,showPrice:+g>0,showBuyButton:t,buyButtonType:D,buyBtnExpress:B,showTimeLimit:1==+m,showCountDown:1==+b,showStockNum:1==+h,imageRatio:N?+N:void 0,imageFillStyle:+y||2,pageMargin:+_,goodsMargin:+v,textAlignType:w,textStyleType:+O,processBarType:+k,processBarNumType:+A,borderRadiusType:+x,showOriginPrice:E,goodsSource:P,isNew:C}}},vKc2:function(e,t,r){r.d(t,"b",function(){return n}),r.d(t,"c",function(){return i}),r.d(t,"a",function(){return a}),r.d(t,"g",function(){return o}),r.d(t,"h",function(){return c}),r.d(t,"i",function(){return s}),r.d(t,"l",function(){return l}),r.d(t,"m",function(){return u}),r.d(t,"e",function(){return p}),r.d(t,"d",function(){return d}),r.d(t,"k",function(){return g}),r.d(t,"f",function(){return f}),r.d(t,"j",function(){return h});var n={GOODS:0,GOODS_LIST:1},i=/^http[s]?:\/\//,a={MEET_REDUCTION:"MEET_REDUCTION",SECKILL:"SECKILL",LIMIT_TIME_DISDCOUNT:"LIMIT_TIME_DISDCOUNT",BALE:"BALE",DEPOSIT_EXPANSION:"DEPOSIT_EXPANSION",HELP_DEPOSIT_EXPANSION:"HELP_DEPOSIT_EXPANSION",GROUPON:"GROUPON",POSTAGE_FREE:"POSTAGE_FREE",SECOND_HALF:"SECOND_HALF",TUAN:"TUAN",HELP_CUT:"HELP_CUT",COUPON:"COUPON",RECOMMENDED_CARD:"RECOMMENDED_CARD"},o=["customerDiscount","mergedCustomerDiscount"],c=["seckill","limitTimeDiscount","groupon","tuan","helpCut","helpDepositExpansion","coupon"],s=["SECKILL","GROUPON","LIMIT_TIME_DISDCOUNT","TUAN"],l={primary:"primary",weak:"plain",service:"other"},u="#FAAB0C",p={SECKILL:"seckill",HELPCUT:"helpCut"},d={SHOW_INTELLIGENT_SORT:{OPEN:"1",CLOSE:"0"},IS_SHOW_ALL:{ALL:"1",CUSTOM:"0"}},g={OPEN:"1",CLOSE:"0"},f={1:"关键",0:"普通"},h={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}},vfbc:function(e,t,r){r.d(t,"a",function(){return a}),r.d(t,"g",function(){return o}),r.d(t,"e",function(){return c}),r.d(t,"f",function(){return s}),r.d(t,"i",function(){return l}),r.d(t,"b",function(){return p}),r.d(t,"c",function(){return d}),r.d(t,"d",function(){return g}),r.d(t,"h",function(){return f});var n=r("ZnHA"),i=r("Xq7Z"),a=e=>{var{startAt:t,endAt:r}=e,i=new Date().getTime();return t>i?n.a.NOT_START:r<i?n.a.END:n.a.START},o=e=>{var{discountType:t,discountValue:r,discountPrice:i,price:a}=e;if(+t===n.c.discount){if(r>=10)return!1}else if(+t===n.c.amount&&+i>+a)return!1;return!0},c=e=>{var{discountType:t,discountValue:r,discountPrice:i,price:a}=e;if(+t===n.c.discount){if(r<10)return r+"折起"}else if(+t===n.c.amount&&+i<+a)return"减"+r+"元起"},s=e=>{var{totalSoldNum:t,stockNum:r}=e,i=Math.ceil(t/(t+r)*100);return i>0&&i<n.e&&(i=n.e),i};var l=e=>a(e)===n.a.END;function u(e){return a(e)===n.a.NOT_START}var p=(e,t)=>u(e)?"即将开抢":l(e)||function(e){return+e.stockNum<=0}(e)?"去看看":t||"立即抢购",d=function(e){void 0===e&&(e={});var{startAt:t,endAt:r}=e,n=new Date().getTime();return u(e)?t-n:l(e)?0:r-n},g=(e,t)=>{var r=+t===i.g.BIG;return u(e)?r?"距开始仅剩":"距开始":l(e)?"":r?"距结束仅剩":"距结束"},f=(e,t,r)=>{var n=(t-1)*r;return e.split(",").slice(n,n+r)}},w4K4:function(e,t,r){r.d(t,"a",function(){return n});var n=["knowledge-huge","knowledge-twoinrow","knowledge-threeinrow","knowledge-horizontal-layout","knowledge-huge-twosmall","knowledge-scroll"]},yEWV:function(e,t,r){r.d(t,"a",function(){return i}),r.d(t,"b",function(){return a});var n=r("jA1y"),i=e=>Object(n.c)({path:"/wscdeco/guang/live/preview.json",query:{kdtId:e}}),a=e=>Object(n.c)({path:"/wscdeco/guang/live/room-info.json",query:{id:e}})},"z6H/":function(e,t,r){r.d(t,"a",function(){return o}),r.d(t,"d",function(){return c}),r.d(t,"c",function(){return s}),r.d(t,"b",function(){return l});var n=r("Fcif"),i=r("jA1y"),a={from:"weapp",v:"2"},o=e=>Object(i.c)({path:"/wscshop/ump/groupon/autoObtain.json",data:Object(n.a)({},a,e)}),c=e=>Object(i.c)({path:"/wscshop/ump/groupon/manualObtain.json",data:Object(n.a)({},a,e)}),s=e=>Object(i.c)({path:"/wscshop/ump/groupon/grouponLuckyList.json",data:Object(n.a)({},a,e)}),l=e=>Object(i.c)({path:"/wscshop/ump/groupon/activityList.json",data:Object(n.a)({},a,e)})}}; 
 			}); 
		__wxRoute = 'packages/async-usecenter/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/@vant/weapp/dist/button/index.js';	define("packages/async-usecenter/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/async-usecenter/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/async-usecenter/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/@vant/weapp/dist/tag/index.js';	define("packages/async-usecenter/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/async-usecenter/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/async-usecenter/common/components/loadmore/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/common/components/loadmore/index.js';	define("packages/async-usecenter/common/components/loadmore/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("/eJZ",{"/eJZ":function(e,r){Component({properties:{type:{type:String,value:"loading"},text:{type:String,value:""}}})}}); 
 			}); 	require("packages/async-usecenter/common/components/loadmore/index.js");
 		__wxRoute = 'packages/async-usecenter/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/common/components/theme-view/index.js';	define("packages/async-usecenter/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/async-usecenter/common/components/theme-view/index.js");
 		__wxRoute = 'packages/async-usecenter/components/external-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/external-sku/index.js';	define("packages/async-usecenter/components/external-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hlZk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hlZk:function(t,e,a){a.r(e);var s=a("rqVN"),h=a("tqDJ"),r=getApp();Object(s.b)({name:"external-sku",properties:{show:{type:Boolean,observer(t){t&&this.data.alias&&this.fetchSkuData()}},alias:String},data:{themeClass:r.themeClass},lifetimes:{attached(){this.on("component:sku:cart",this.handleAddCart)},detached(){this.off("component:sku:cart",this.handleAddCart)}},methods:{fetchSkuData(){var{alias:t}=this.data;Object(h.a)(t).then(t=>{this.setYZData({skuData:t})}).catch(t=>{var{msg:e=""}=t;wx.showToast({title:e||"请求数据失败",icon:"none"})})},handleAddCart(t){"add"==t.type&&wx.showToast({title:"添加购物车成功",icon:"none"})},handleSkuClose(){this.setYZData({"skuData.showGoodsSku":!1}),this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/async-usecenter/components/external-sku/index.js");
 		__wxRoute = 'packages/async-usecenter/components/form-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/form-button/index.js';	define("packages/async-usecenter/components/form-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xTEc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xTEc:function(e,s,r){r.r(s);var t=r("rqVN");Object(t.b)({properties:{businessModule:{type:String,value:""}},methods:{onButtonTap(e){var s=e.detail.formId||"";this.createFormId({weapp_type:"custom",form_id:s,business_module:this.data.businessModule})},createFormId(e,s,r){getApp().carmen({api:"wsc.weapp.formid/1.0.0/add",data:e,method:"GET",success:e=>{s&&s(e)},fail:e=>{r&&r(e.msg,e)}})}}})}})); 
 			}); 	require("packages/async-usecenter/components/form-button/index.js");
 		__wxRoute = 'packages/async-usecenter/components/guang/live-status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/guang/live-status/index.js';	define("packages/async-usecenter/components/guang/live-status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QCSV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QCSV:function(t,e,s){s.r(e);var r=s("3P8R");Component({externalClasses:["custom-class"],properties:{state:{type:Number,observer:"setState"},startedAt:Number,memberCount:Number},attached(){this.setState()},methods:{setState(){this.setData(Object(r.a)({state:this.data.state,startedAt:this.data.startedAt,memberCount:this.data.memberCount}))}}})}})); 
 			}); 	require("packages/async-usecenter/components/guang/live-status/index.js");
 		__wxRoute = 'packages/async-usecenter/components/recommend-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/recommend-goods/index.js';	define("packages/async-usecenter/components/recommend-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aOWM",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aOWM:function(e,t,i){i.r(t);var r=i("jA1y"),s=i("u8kV"),a=i("GrZP");Object(s.c)({behaviors:[a.a],properties:{bizName:{type:String},loadMore:{type:Boolean}},data:{isOpen:!1},ready(){var e=this,{bizName:t}=this.data,i="/wsctrade/recommend-config.json";"cs~mg"===t?i="/wscump/recommend-config.json":"uc~mg"===t&&(i="/wscuser/scrm/api/benefitcard/recommend-config.json"),Object(r.c)({method:"POST",path:i,data:{bizName:t}}).then(function(t){void 0===t&&(t={});var{isOpen:i=!1}=t;e.setYZData({isOpen:i})}).catch(()=>{})},methods:{onAfterload(e){var{detail:t}=e;this.isFetching=!1,this.triggerEvent("afterload",t.recommendList)},refresh(){if(!this.isFetching){var e=this.selectComponent("#recommend");e&&e.fetchList&&e.fetchList(),this.isFetching=!0}}}})}})); 
 			}); 	require("packages/async-usecenter/components/recommend-goods/index.js");
 		__wxRoute = 'packages/async-usecenter/components/recommend/components/ump-tags/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/recommend/components/ump-tags/index.js';	define("packages/async-usecenter/components/recommend/components/ump-tags/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dEtN",{dEtN:function(t,e,o){o.r(e);Component({data:{colors:{tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},properties:{show:{type:Boolean,value:!1},goodsInfo:Object,maxCount:{type:Number,value:1}},observers:{goodsInfo(t){void 0===t&&(t={});var{showDefaultTags:e=[],showTags:o=[]}=t;this.setData({normalTags:o.filter(t=>t).slice(0,this.data.maxCount),defaultTags:e.filter(t=>t).slice(0,this.data.maxCount)})}}})}}); 
 			}); 	require("packages/async-usecenter/components/recommend/components/ump-tags/index.js");
 		__wxRoute = 'packages/async-usecenter/components/recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/recommend/index.js';	define("packages/async-usecenter/components/recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},g={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},u=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===u.g.SMALL&&+e!==u.k.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},g,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),g=m.some(e=>e.showRankingInfo),{heightStyle:u}=this.data;if(g&&-1!==u.indexOf("overflow")){var y=u.replace(/[^0-9]/gi,"");u="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:u}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}})); 
 			}); 	require("packages/async-usecenter/components/recommend/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/audio/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/audio/index.js';	define("packages/async-usecenter/components/showcase/audio/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eW2s",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"WW+/":function(t,e,a){var r=a("a1Mm");function n(t){return new Promise((e,a)=>{wx.request({url:t+"?avinfo",success:t=>{e(t.data)},fail:t=>{a(t)}})})}function o(t){return Math.floor(+t.format.duration)}function i(t){var e="";return /\.amr$/i.test(t)&&(e="?avthumb/mp3/ab/64k/writeXing/0"),t+e}e.a={getAudioInfo(t){var e=Object(r.a)(function(t){return t.split("?")[0]}(t),"",!1),a=e+"@64k.mp3";return n(a).then(t=>({url:a,duration:o(t)})).catch(()=>n(e).then(t=>({url:i(e),duration:o(t)})))}}},eW2s:function(t,e,a){a.r(e);var r=a("Fcif"),n=a("u8kV"),o=a("svh/"),i=a("a1Mm"),s=a("rDSc"),g=a("WW+/"),d=a("h3z7"),h=a("lZq6"),p=a("GXW/"),c=0;Object(n.b)({behaviors:[h.a,p.a],mapData:Object(r.a)({},Object(o.h)("/",{logo(t){var{avatar:e}=this.data.componentData||{};return Object(i.a)(e||t.shop.logo,"!80x80.jpg")}})),properties:{componentData:{type:Object,value:{},observer(t){this.observerComponentData(t)}}},data:{curComponentData:{}},attached(){this.initComponent()},ready(){d.a.on("pause-"+this.data.index,this.handlePause,this),d.a.on("stop-"+this.data.index,this.handleStop,this),d.a.on("play",this.handlePlay,this)},methods:{initComponent(){var{audio:t,bubble:e,style:a,title:r,loop:n,reload:o,type:i}=this.data.componentData||{},s="https://b.yzcdn.cn/v2/image/wap/audio/"+("left"===e?"player":"green_player")+".gif";this.setData({curComponentData:{style:+a,title:r,loadingIcon:"https://b.yzcdn.cn/v2/image/wap/common/loading.gif",playerImg:s,bubble:e,percentage:0,loop:1==+n,reload:1==+o,status:c,isLoaded:!1,isLoading:!1,formatedCurrentTime:"00:00",formatedDuration:"00:00",canPlay:!1,type:i}}),g.a.getAudioInfo(t).then(t=>{var{url:e}=t;this.setData({"curComponentData.src":e}),this.triggerEvent("src-change",{index:this.data.index,src:e})})},observerComponentData(t){var e=Object(s.a)(t,["loop","reload","style"]);this.setData({curComponentData:Object.assign({},this.data.curComponentData,e)})},handleTrigger(t){this.triggerEvent("btn-click",t.detail),this.sendStartLogger()},handleUpdateProgress(t){this.triggerEvent("slider-drag",t.detail)},handlePause(t){var{currentTime:e}=t;this.sendStopLogger(e)},handleStop(){this.sendStopLogger()},sendStartLogger(){this.startLogger||(this.startLogger=!0,this.ensureAppLogger("logger",{et:"click",ei:"play",en:"开始播放",params:Object(r.a)({banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},sendStopLogger(t){this.hasSendStopLogger||(this.hasSendStopLogger=!0,this.ensureAppLogger("logger",{et:"custom",ei:"play_time",en:"播放时长",params:Object(r.a)({time:Math.ceil(t||this.data.duration),banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/audio/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/captain-components/goods-search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/captain-components/goods-search/index.js';	define("packages/async-usecenter/components/showcase/captain-components/goods-search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aWL2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aWL2:function(e,t,i){i.r(t);var o=i("Ix7h"),s=i("z1RG"),r=i("gNlG");function a(e){var{scrollCheckFunc:t}=this.data;t||(t=Object(o.a)(e=>{var{isStartFixed:t,isNeedFixedScroll:i,isFixed:o,searchScrollTop:r,componentHeight:a}=this.data;if(t&&i){var c=e.scrollTop<r;if(o!==c&&s.a.hasStickyControlItem("searchTop")){s.a.publicStickyControlSubscribe("searchTop",c,a);var{positionTop:l}=s.a.getStickyControlItem("searchTop")||{},h=s.a.getStickyControlNextTop("searchTop")-a,n=c?l:h;this.setData({isFixed:c,stickyTop:n})}this.setData({searchScrollTop:e.scrollTop})}},300),this.setData({scrollCheckFunc:t},()=>{e&&e()}))}Component({behaviors:[r.a],options:{addGlobalClass:!0},properties:{positionType:{type:Number,value:0},positionShowMethod:{type:Number,value:0},textAlignMethod:{type:Number,value:0},hotSearchKeys:{type:Array,value:[]},textColor:String,searchBg:String,borderMethodStyle:String,borderStyleColor:String,borderStyleHeight:{type:Number,value:40},zIndex:Number,scrollWords:Boolean,scrollInterval:Number,showScan:Boolean},data:{inputWidth:"auto",isNeedFixed:!1,isStartFixed:!1,isFixed:!1,isNeedFixedScroll:!1,hasGetSearchTop:!1,searchTop:0,isAlignLeft:!0,searchScrollTop:0,scrollCheckFunc:null,stickyTop:0,transitionTime:300,componentHeight:40},attached(){var{isNeedFixed:e,isFixed:t,isNeedFixedScroll:i,isAlignLeft:o,positionType:r,textAlignMethod:a,positionShowMethod:c,borderStyleHeight:l}=this.data;e=t=1==+r,i=1==+c,o=0==+a;var h=l+10;this.setData({isNeedFixed:e,isFixed:t,isNeedFixedScroll:i,isAlignLeft:o,componentHeight:h,stickyTop:i?-h:0}),e&&(s.a.setStickyControlSubscribe(this.handelStickyTop,this,"searchTop"),s.a.setStickyControlCheckItem("searchTop",0),i&&(this.pageKey=this.setPageScrollControlSubscribe(this.searchScroll,this)))},ready(){var{isNeedFixed:e}=this.data;e&&this.searchScrollObserve()},detached(){this.delPageScrollControlSubscribe(this.searchScroll,this,this.pageKey)},methods:{searchScrollObserve(){var{isNeedFixedScroll:e,componentHeight:t}=this.data;wx.createIntersectionObserver(this,{thresholds:[1]}).relativeToViewport().observe(".search-position__view",t=>{var{top:i}=t.boundingClientRect,o=i<=0,{zIndex:r}=this.data;121!==r&&s.a.setStickyControlCheckItem("searchTop",o?r:0,!0),e?s.a.setStickyControlItem("searchTop",0,o):this.searchStickyControl(o)}),e&&wx.createIntersectionObserver(this,{thresholds:[0]}).relativeToViewport().observe(".search-position__view",e=>{var{top:i}=e.boundingClientRect,o=i<=-t,s=-t;this.setData({isStartFixed:o,stickyTop:s})})},searchStickyControl(e){var{isNeedFixedScroll:t,componentHeight:i}=this.data,o=t?0:i;s.a.setStickyControlItem("searchTop",o,e);var{positionTop:r=0}=s.a.getStickyControlItem("searchTop")||{},a=t?-i:r;this.setData({isStartFixed:e,stickyTop:a})},searchScroll(e){this.handelScrollPosition(e)},handelStickyTop(e){var{type:t,stickyTop:i=0}=e;"stickyTop"===t&&this.setData({stickyTop:i})},handelScrollPosition(e){var{scrollCheckFunc:t}=this.data;t?t(e):a.call(this,()=>{var{scrollCheckFunc:t}=this.data;t(e)})},handleSwiperChange(e){this.triggerEvent("swipe-change",e)},handleScanIconTap(){this.triggerEvent("scan-icon-click")},noop(){}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/captain-components/goods-search/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/captain-components/image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/captain-components/image/index.js';	define("packages/async-usecenter/components/showcase/captain-components/image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FW1d",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FW1d:function(e,t,a){a.r(t);var i=a("Fcif"),r=a("9KEa"),h=a("J5ux"),s=a("KEq0"),l=a.n(s);Component({options:{addGlobalClass:!0},type:"image",properties:{useScene:{type:String,value:""},showMethod:{type:Number,value:0},size:{type:Number,value:0},images:{type:Array,value:[]},count:{type:Number,value:3},swipeFill:{type:Boolean,value:!1},hotareaLinkBorder:{type:Boolean,value:!1},borderWidth:{type:Number,value:0},backgroundColor:{type:String},color:{type:String},slideSetting:{type:Number,value:0},slideUnivisibleRatio:{type:Number,value:.8},pageMargin:{type:[String,Number],value:0},imageStyle:{type:Number,value:1},cornerType:{type:Number,value:1},indicator:{type:[String,Number],value:1},im:{type:Object,value:{}}},data:{showType:h.e.SWIPE,listData:[],imageFillStyle:"aspectFit",swipeHeight:0,slideHeight:0,slideTotalWidth:0,slideShowCnt:3,fixedMode:!0,textNavShowWidth:0,hasHotArea:!1,current:0,currentItemHasTitle:!1,SHOW_TYPES:h.e,IMAGE_STYLE_MAP:h.b,CORNER_TYPE_MAP:h.a},attached(){var{showMethod:e,size:t,images:a=[],count:h,swipeFill:s,slideSetting:l,height:o,pageMargin:g,borderWidth:d,imageStyle:n,cornerType:u,indicator:c}=this.properties;if(!(a.length<=0)){this.pixelRatio=750/(Object(r.b)().windowWidth||375);var m=g*this.pixelRatio,v=750-2*m,p=this.getShowType(e),{firstPageDataHeight:S,firstPageDataWidth:w}=this.getFirstPageData(o,a),{featureOptions:H,imgNavShowPerWidth:y,imgNavShowHeight:N,slideHeight:W,slideWidth:T}=this.getFeatureOptions(p,v,S,w,l,h,a,t,m,d),{list:f,hasHotArea:b,slideTotalWidth:E}=this.getFormatedList(a,p,v,W,T,N,y);this.setData(Object(i.a)({showType:p,listData:f,imageFillStyle:s?"aspectFill":"aspectFit",slideHeight:W,slideTotalWidth:E,hasHotArea:b,pageMargin:g,imageStyle:n,cornerType:u,indicator:c,currentItemHasTitle:this.computeCurrentHasTitle(a,0)},H))}},methods:{getFeatureOptions(e,t,a,i,r,s,l,o,g,d){var n=0,u=0,c=0,m=0,v={};if(e===h.e.SWIPE)v.swipeHeight=this.getSwipeHeight(t,a,i);else if(e===h.e.TEXT_NAV||e===h.e.IMAGE_NAV){v.fixedMode=0===r;var{offset:p,navShowCount:S}=this.getNavData(v.fixedMode,s,l);({imgNavShowPerWidth:n,imgNavShowHeight:u}=this.getImgNavData(e,i,a,p,S,t)),v.textNavShowWidth=this.getTextNavData(e,p,S,t)}else e==h.e.SLIDE&&(v.slideShowCnt=this.getSlideShowCnt(o,s),({slideHeight:c}=this.getSlideWidthAndHeight(e,o,v.slideShowCnt,a,i,t)),m=this.getSlideWidth(g,l,d));return{featureOptions:v,imgNavShowPerWidth:n,imgNavShowHeight:u,slideHeight:c,slideWidth:m}},getFormatedList(e,t,a,i,r,s,o){var g=!1,d=[...e].concat();return d.forEach(e=>{t==h.e.TOP2END?(e.showHeight=Math.ceil(e.imageHeight*(a/e.imageWidth)),e.showWidth=a):t==h.e.SLIDE?(e.showHeight=i,e.showWidth=Math.floor(i*(e.imageWidth/e.imageHeight)),r+=e.showWidth):t==h.e.IMAGE_NAV&&(e.showWidth=o/this.pixelRatio,e.showHeight=s/this.pixelRatio),"hotarea"===e.linkType&&(g=!0),e.imageUrl=l()(e.imageUrl,"large"),this.setHotAreas(e,a),delete e.type,delete e.imageId,delete e.imageThumbUrl,delete e.templateId}),{hasHotArea:g,slideTotalWidth:r,list:d}},getShowType(e){var t=h.e.SWIPE;switch(e){case 1:case 6:t=h.e.SLIDE;break;case 7:t=h.e.TOP2END;break;case 8:t=h.e.IMAGE_NAV;break;case 9:t=h.e.TEXT_NAV;break;default:t=h.e.SWIPE;}return t},getSlideShowCnt(e,t){var a=3;switch(e){case 0:a=2;break;case 1:a=3;break;case 2:a=t||3;break;default:a=2;}return a},getSwipeHeight:(e,t,a)=>Math.ceil(e*(t/a)),getSlideWidth:(e,t,a)=>(void 0===t&&(t=[]),2*e+(t.length-1)*a*2),getFirstPageData(e,t){void 0===t&&(t=[]);var a=320,i=e||320;return t.length>0&&(i=t[0].imageHeight||320,a=t[0].imageWidth||320),{firstPageDataWidth:a,firstPageDataHeight:i}},getSlideWidthAndHeight(e,t,a,i,r,s){var l=0;return e===h.e.SLIDE&&(l=+t===h.d.big?Math.ceil(.88*s*i/r):+t===h.d.small?Math.ceil(.4*s*i/r):Math.floor((s-2*(a-1))/(a-.8)*(i/r))),{slideHeight:l}},getNavData(e,t,a){void 0===a&&(a=[]);var i=e?0:.8,r=t;return e&&(r=a.length),{fixedMode:e,offset:i,navShowCount:r}},getImgNavData(e,t,a,i,r,s){var l=0,o=0;return e===h.e.IMAGE_NAV&&(o=Math.ceil(s/(r-i)),l=Math.floor(o*(a/t))),{imgNavShowPerWidth:o,imgNavShowHeight:l}},getTextNavData(e,t,a,i){var r=0;return e===h.e.TEXT_NAV&&(r=Math.ceil(i/(a-t))),r},computeCurrentHasTitle:(e,t)=>!!e[t].title,calcActualTapPoint(e,t,a){var{top:i,left:r,height:h,width:s}=a,l=t.touches[0],{imageWidth:o,imageHeight:g}=e;return{x:o*((l.clientX-r)/s),y:g*((l.clientY-i)/h)}},findContainedHotArea(e,t){if(t)return t.find(t=>e.x>=t.startX&&e.x<=t.endX&&e.y>=t.startY&&e.y<=t.endY)},setHotAreas(e,t){var a=t/e.imageWidth;"hotarea"===e.linkType&&(e.hotAreas=e.hotAreas||[],e.hotAreas.forEach(e=>{e.top=Math.floor(e.startY*a),e.left=Math.floor(e.startX*a),e.width=Math.floor((e.endX-e.startX)*a),e.height=Math.floor((e.endY-e.startY)*a)}))},handleImageClick(e){var{imgIndex:t}=e.currentTarget.dataset,{listData:a}=this.data,i=a[t];this.triggerEvent("itemClick",i)},handleImageChange(e){var{listData:t}=this.data,{current:a}=e.detail;this.setData({current:a,currentItemHasTitle:this.computeCurrentHasTitle(t,a)}),this.triggerEvent("itemChange",{value:a})},handleHotareaNavigate(e){var{hotarea:t={},imgurl:a=""}=e.currentTarget.dataset;this.triggerEvent("navigate",Object(i.a)({},t,{imageUrl:a}))},handleContactBack(e){this.triggerEvent("contactback",e.detail)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/captain-components/image/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/captain-components/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/captain-components/search/index.js';	define("packages/async-usecenter/components/showcase/captain-components/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("TsDn",{TsDn:function(e,t){Component({externalClasses:["search-class","input-class","cancel-class"],properties:{show:{type:Array,value:["icon","cancel"]},cancelText:{type:String,value:"取消"},keyword:{type:String,value:""},pickerWidth:{type:Number,value:55},searchClass:String,placeholder:{type:String,value:"请输入查询关键字",observer(e){var t=0,a=/^[A-Za-z1-9]$/;e.split("").forEach(e=>{t+=a.test(e)?10.5:15}),this.setData({placeholderText:e,inputWidth:t+"px"})}},range:{type:Array,value:[]},rangeIndex:{type:Number,value:0},useCancel:{type:Boolean},onlySearch:{type:Boolean,value:!1},alignLeft:{type:Boolean,value:!1},searchStyle:String,cancelStyle:String,inputStyle:{type:String,value:"height:36px;"},innerInputStyle:String,focus:{type:Boolean,value:!1},disabled:{type:Boolean,value:!1},textColor:{type:String,value:"#969799"},adjustPosition:{type:Boolean,value:!0},searchIconStyle:String,showScan:Boolean},data:{inputWidth:"auto",placeholderText:""},attached(){this.data.useCancel||this.data.range.length||this.setData({onlySearch:!0}),setTimeout(()=>{this.setData({placeholderText:this.data.placeholder})},0)},methods:{pickerChange(e){var{value:t}=e.detail;this.triggerEvent("pickerchange",{value:t,text:this.data.range[t]})},search(e){this.triggerEvent("search",{value:e.detail.value})},inputChange(e){this._inputvalue=e.detail.value,this.triggerEvent("change",{value:e.detail.value})},cancelSearch(){this.triggerEvent("cancel"),this.setData({keyword:""})},focus(){this.data.onlySearch&&this.setData({onlySearch:!1}),this.triggerEvent("focus")},blur(){this.data.useCancel||this.data.range.length||this._inputvalue||this.setData({onlySearch:!0}),this.triggerEvent("blur")},clearInput(){this.setData({focus:!0}),this.triggerEvent("change",{value:""})}}})}}); 
 			}); 	require("packages/async-usecenter/components/showcase/captain-components/search/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/column/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/column/index.js';	define("packages/async-usecenter/components/showcase/column/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oHkP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QcoY:function(t,e,o){o.d(e,"a",function(){return i}),o.d(e,"b",function(){return s});var n=o("9KEa");function i(t,e){if(!t)return"";var o=new Date(t),n=o.getFullYear(),i=o.getMonth()+1,s=o.getDate(),r=(i<10?"0"+i:i)+"-"+(s<10?"0"+s:s);return e?n+"-"+r:r}function s(){var t=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:e}=Object(n.b)();return!t||"ios"!==e}},oHkP:function(t,e,o){o.r(e);var n=o("Fcif"),i=o("3tyi"),s=o("jA1y"),r=o("lZq6"),a=o("QcoY"),u=o("GXW/");Component({options:{addGlobalClass:!0},type:"column",behaviors:[r.a,u.a],properties:{componentData:{type:Object,value:{}},kdtId:{type:String}},data:{itemType:"column",title:"",showTitle:!1,showTitleAll:!1,list:[],hideContentSubsCount:0},attached(){var t=this.data.componentData;this.setData({itemType:"column",title:t.title||"",showTitle:1===parseInt(t.show_title,10),showTitleAll:1===parseInt(t.show_title_all,10),list:t.sub_entry.map(t=>Object(n.a)({},Object(i.a)(t,"alias","cover","title","summary"),{price:t.price,count:+t.contents_count,subCount:+t.subscriptions_count,showPriceInfo:this.showPriceInfo()})),hideContentSubsCount:0}),this.getColumnList(t)},methods:{showPriceInfo:()=>Object(a.b)(),getColumnList(t){"custom"===t.column_from&&(t.ids=t.sub_entry.map(t=>t.id).join(",")),Object(s.c)({path:"/wscshop/showcase/knowledge/columnlist",data:{source:"custom"===t.column_from?1:0,ids:t.ids?t.ids:"",kdt_id:this.data.kdtId,pageSize:3}}).then(e=>{e&&this.setData({list:this.mergeColumn(t,e)})})},mergeColumn(t,e){var o,i=[];return o=e.filter(t=>null!=t).map((e,o)=>{var{buyStatus:s={},contentCount:r=0,cardUserCount:u=0,picture:c={},lastUpdatedInfo:l={}}=e;l.publishAt=Object(a.a)(l.publishAt);var d=function(e){for(var o=0;o<t.sub_entry.length;o++){var n=t.sub_entry[o];if(n.id===e)return n}return{}}(e.id),p=this.getBannerId(o+1),m=Object(n.a)({goods_id:e.goodsId,item_id:e.id,item_type:"paid_column",component:"paid_column",banner_id:p},this.getComponentLoggerExtraParams());return i.push(m),Object(n.a)({},d,e,s,c,{lastUpdatedInfo:l,price:s.price||0,isVip:!!s.isVipDiscount,count:r,subCount:u,isFree:1===s.isFree,showPriceInfo:this.showPriceInfo()})}),this.ensureAppLogger("view",i),o},goToAllColumn(){wx.navigateTo({url:"/packages/paidcontent/list/index?type=column"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/column/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/content/index.js';	define("packages/async-usecenter/components/showcase/content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RLuV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QcoY:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"b",function(){return s});var i=n("9KEa");function o(t,e){if(!t)return"";var n=new Date(t),i=n.getFullYear(),o=n.getMonth()+1,s=n.getDate(),r=(o<10?"0"+o:o)+"-"+(s<10?"0"+s:s);return e?i+"-"+r:r}function s(){var t=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:e}=Object(i.b)();return!t||"ios"!==e}},RLuV:function(t,e,n){n.r(e);var i=n("Fcif"),o=n("3tyi"),s=n("jA1y"),r=n("lZq6"),a=n("QcoY"),c=n("GXW/");Component({options:{addGlobalClass:!0},type:"content",behaviors:[r.a,c.a],properties:{componentData:{type:Object,value:{}},kdtId:{type:String}},data:{itemType:"content",title:"",showTitle:!1,showTitleAll:!1,list:[],hideContentSubsCount:0},attached(){var t=this.data.componentData;this.setData({itemType:"content",title:t.title||"",showTitle:1===parseInt(t.show_title,10),showTitleAll:1===parseInt(t.show_title_all,10),list:t.sub_entry.map(t=>Object(i.a)({},Object(o.a)(t,"alias","cover","title","summary","buyTime"),{price:t.price,subCount:+t.subscriptions_count,mediaType:+t.media_type,time:Object(a.a)(t.publish_at,!0),isFree:Boolean(t.is_free&&t.column_alias),showPriceInfo:this.showPriceInfo()})),hideContentSubsCount:0}),this.getContentList(t)},methods:{showPriceInfo:()=>Object(a.b)(),getContentList(t){"custom"===t.content_from&&(t.ids=t.sub_entry.map(t=>t.id).join(",")),Object(s.c)({path:"/wscshop/showcase/knowledge/contentlist",data:{source:"custom"===t.content_from?1:0,ids:t.ids?t.ids:"",kdt_id:this.data.kdtId,pageSize:6}}).then(e=>{e&&this.setData({list:this.mergeContent(t,e)})})},mergeContent(t,e){var n,o=[];return n=e.filter(t=>null!=t).map((e,n)=>{var{buyStatus:s={},contentCount:r=0,cardUserCount:c=0,publishAt:u}=e,l=function(e){for(var n=0;n<t.sub_entry.length;n++){var i=t.sub_entry[n];if(i.id===e)return i}return{}}(e.id),p=this.getBannerId(n+1),d=Object(i.a)({goods_id:e.goodsId,item_id:e.id,item_type:"paid_content",component:"paid_content",banner_id:p},this.getComponentLoggerExtraParams());return o.push(d),Object(i.a)({},l,e,s,{publishAt:Object(a.a)(u,!0),price:s.price||0,isVip:!!s.isVipDiscount,count:r,subCount:c,isFree:1===s.isFree,showPriceInfo:this.showPriceInfo()})}),this.ensureAppLogger("view",o),n},goToAllContent(){wx.navigateTo({url:"/packages/paidcontent/list/index?type=content"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/content/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/coupon/index.js';	define("packages/async-usecenter/components/showcase/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ikx3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ikx3:function(t,e,a){a.r(e);var o=a("Fcif"),i=a("u8kV"),s=a("9Bnu"),u=a("taYb"),n=a("tuFO"),r=a.n(n),p=a("lZq6"),d=a("GXW/"),l=a("RY8z"),c=a("DXKY"),g=a("pNNE"),h=a("jjul"),D=a("34aL");Object(i.c)({behaviors:[p.a,d.a],data:{coupons:[],layoutClass:"",config:{},guideInfo:{display:!1},isNormalTemplate:!0,isRightImgStyle:!1,disabledTextClass:!0,dialogTitle:"已经添加至我的优惠券",isCrossStore:!1,hasMobile:!1},attached(){var{componentData:t,kdtId:e}=this.data,{coupon_active_type:a}=t;this.setYZData({isCrossStore:1===a}),this.initCoupons(u.a.toCamelCase(Object(o.a)({coupon_style:1,coupon_color:1,kdtId:e},t)))},methods:{setDisabledClass(t){void 0===t&&(t=[]);var e=!1,{componentData:a={}}=this.data,{layout:o,coupon_style:i=1}=a;return o||(o=t.length),i=+i,(1===(o=+o)||2===o&&7!==i&&8!==i||(3===o||4===o)&&(6===i||8===i))&&(e=!0),e},getRightImg(t,e){var{layout:a=4,coupon_style:o=1}=this.data.componentData,{coupon_color:i=1}=this.data.componentData;return e&&(i=6),7!=+o||1!==a&&2!==a?"":h.g[a][i]},getLayoutClass(t,e){void 0===e&&(e=[]);var{layout:a}=t;return a||(a=e.length>3?4:e.length),"cap-coupon__item--"+h.c[a]+" "+(1!=+a?"cap-coupon__item--multi":"")},async initCoupons(t){var e=await Object(s.a)(),{isCrossStore:a}=this.data,o=((a?t.platformCoupon:t.coupon)||[]).map(t=>t.id);(a?this.fetchCrossStoreCouponList:this.fetchSingleStoreCouponList)(t).then(a=>{var i=this.formatCoupon(a||[]);i.length&&(this.sendViewLogger(i),this.setYZData({coupons:i,config:t,layoutClass:this.getLayoutClass(t,i),isNormalTemplate:6!==t.couponStyle,lookMore:o.length>6,loaded:!0,disabledTextClass:this.setDisabledClass(i),hasMobile:e.mobile}))})},fetchSingleStoreCouponList(t){var{coupon:e=[],couponNum:a,kdtId:o}=t,i=+a;(0===i||i>10)&&(i=10);var s={ids:e.map(t=>t.id).slice(0,i).join(","),pageNum:1,pageSize:i,type:1,timelineStatus:2,source:"wap_showcase",kdtId:o,activityTypeGroup:1,includeNotSupportSend:t.hideEmptyCoupon,isDisableUnshare:t.hideUnsharedCoupon,bizIdentity:"SEC",bizScene:"EC_BIZ_SD_VOUCHER_COMP"};return g.a.searchCoupons(s)},fetchCrossStoreCouponList(t){var{platformCoupon:e,kdtId:a,hideEmptyCoupon:o}=t,i={kdtId:a,alias:(e&&e.map(t=>t.promoterResourceAlias)||[]).join(","),source:1,hideInvalid:+o};return g.a.searchPlatformCoupons(i)},getCouponText(t){var e,{activityBudgetDTO:{sendStockQty:a},activityDTO:{status:o}}=t,{componentData:i={}}=this.data,{layout:s=4,couponStyle:u=1}=i;return 7!==u&&(e=1===o?"已失效":0===a?"已抢光":""),e||(1==+s?"立即领取":"领取")},getFontSize(t){void 0===t&&(t="");var{componentData:e={}}=this,{couponStyle:a=1,layout:o=4}=e,i=t.length,s=6!=+a&&7!=+a?"normal":a,u=i>7?7:i<3?3:i;return h.a[s][+o][u]},formatCoupon(t){var{componentData:e={}}=this.data,{coupon:a=[]}=e;return Array.isArray(t)?t.map(t=>{var{activityDTO:e={},activityBudgetDTO:o={},voucherUsingRuleDTO:i={},voucherGenRuleDTO:s={},thresholdCopywriting:u,valueCopywriting:n,unitCopywriting:r,applicableGoodRangeDesc:p,shopName:d,promoterResourceAlias:l,sign:c=""}=t,{status:g,title:h,alias:D,id:C}=e,{sendStockQty:m}=o,{thresholdAmount:y}=i,{preferentialMode:v}=s,F=this.getDisabledText(g,m),f=!!F,b=this.getRightImg(t,f),I=c||"";if(0!==a.length){var _=a.find(t=>t.id===D);I=_&&_.sign?_.sign:""}return{id:C,alias:D,sign:I,promoterResourceAlias:l,price0:t.valueCopyWriting,price1:t.unitCopyWriting,atLeast:(y/100).toFixed(2),discount:t.discount,disabledText:F,disabled:f,text:this.getCouponText(t),title:h,thresholdCopywriting:u,formativeContext:t.formative_context,valueCopyWriting:n,unitCopyWriting:r,isRecevied:!1,conditionText:t.thresholdCopywriting+","+t.applicableGoodRangeDesc,rightImg:b,status:1,applicableGoodRangeDesc:p,preferentialType:v,isIncludeChineseCharacter:/(?:[\u3400-\u4DBF\u4E00-\u9FFF\uFA0E\uFA0F\uFA11\uFA13\uFA14\uFA1F\uFA21\uFA23\uFA24\uFA27-\uFA29]|[\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF38\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD884[\uDC00-\uDF4A])/.test(n),characterFontSize:this.getFontSize(n),shopName:d}}):[]},getDisabledText:(t,e)=>1===t?"已失效":0===e?"已抢光":"",onClickCoupon(t){var{coupons:e,isCrossStore:a}=this.data,{index:o}=t.currentTarget.dataset,i=e[o];i&&(3===i.status&&i.userCouponId?g.a.fetchCouponGoodsLink({couponId:i.userCouponId,groupType:"card"}).then(t=>{var{weappUrl:e="",isSwitchTab:a}=t;e&&(a?l.a.switchTab({url:e}):l.a.navigate({url:e}))}).catch(t=>{t&&t.msg&&wx.showToast({title:t.msg,icon:"none"})}):i.disabled||(this.sendClickLogger(i),a?c.a.trigger("feature-platform-coupon:open",i):this.receiveCoupon({index:o,type:h.f.openGuideDialog})))},sendViewLogger(t){var e=[];t.forEach((t,a)=>{t.index=a,t.loggerParams=Object(o.a)({index:a+1,id:t.id,item_id:t.id,act_id:t.id,act_type:105,item_type:"promocard",component:"promocard",banner_id:this.getBannerId(a+1)},this.getComponentLoggerExtraParams()),e.push(t.loggerParams)}),this.ensureAppLogger("logger",{et:"view",ei:"view",en:"优惠券曝光",params:{view_objs:e}})},sendClickLogger(t){this.ensureAppLogger("logger",{et:"click",ei:"click_content",en:"点击",params:t.loggerParams||{}})},dialogConfirm(){var{guideInfo:t,guideType:e}=this.data;this.ensureAppLogger("logger",h.d[e]),this.setYZData({guideInfo:Object(o.a)({},t,{display:!1})}),l.a.navigate({url:t.weappUrl||""})},dialogCancel(){var{guideInfo:t}=this.data;this.setYZData({guideInfo:Object(o.a)({},t,{display:!1})})},receiveCoupon(t){var{index:e,type:a}=t,{kdtId:i,componentData:s,coupons:u,guideInfo:n,hasMobile:p}=this.data,d=u[e],{layout:c=4,risk_type:C,risk_alias:m}=s,y={groupId:d.alias,alias:d.alias,sign:d.sign||"",source:"wap_showcase",kdtId:i,pageAlias:m,pageType:C};g.a.receiveCoupon(y).then(t=>{var{id:s,need_guide:g}=t;if(g){if(a===h.f.openGuideDialog){var C=r()("/wscump/coupon/fetch?alias="+d.alias+"&shopAutoEnter=1","h5",i),{guide_type:m,guide_target_alias:y}=t,{confirmButtonText:v,weappUrl:F}=Object(D.a)({guide_type:m,guide_target_alias:y,redirectUrl:C,kdtId:i}),f={title:m===h.b.BenefitCard?"获得权益卡即可领券":"开通会员即可领券",message:"当前身份不满足领取条件",confirmButtonText:v,display:!0,weappUrl:F};p&&(1===d.status?(d.disabled=!0,d.text="领取"):2===d.status&&(1==+c&&(d.text="立即使用"),d.status=3)),this.ensureAppLogger("logger",h.e[m]),this.setYZData({guideType:m,coupons:u,guideInfo:f,couponIndex:e})}a===h.f.guideResult&&(1===d.status?(d.disabled=!0,d.text="领取"):2===d.status&&(1==+c&&(d.text="立即使用"),d.status=3),this.setYZData({coupons:u,guideInfo:Object(o.a)({},n,{display:!1})}),l.a.navigate({url:n.weappUrl||""}))}else wx.showToast({title:"领取成功",icon:"none"}),d.userCouponId=s,d.isRecevied=!0,1==+c&&(d.text="继续领取"),d.status=2,this.setYZData({coupons:u,guideInfo:Object(o.a)({},n,{display:!1})})}).catch(t=>{1===d.status?(d.disabled=!0,d.text="领取"):2===d.status&&(1==+c&&(d.text="立即使用"),d.status=3),wx.showToast({title:t.msg,icon:"none"}),this.setYZData({coupons:u,guideInfo:Object(o.a)({},n,{display:!1})})})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/coupon/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/course-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/course-group/index.js';	define("packages/async-usecenter/components/showcase/course-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+kvy",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"+kvy":function(e,t,o){o.r(t);var r=o("Fcif"),s=o("lZq6"),a=o("GXW/"),p=getApp();Component({options:{addGlobalClass:!0},type:"edu-goods-group",behaviors:[s.a,a.a],properties:{componentData:{type:Object,observer(){this.updateContent()},value:{}},kdtId:{type:String}},data:{classWrap:"edu-goods-group",groupList:[],displayAllGroup:!1,currentGroup:0,eduGoods:{},themeColor:"",loading:!1},methods:{updateContent(){var e=this.data.componentData;p.getShopTheme().then(t=>{this.setData({themeColor:t.colors["main-bg"],groupList:this.getGroupList(e),classWrap:this.renderClassWrap(e),eduGoods:this.getEduGoods(e)},()=>{})})},getEduGoods:e=>(void 0===e&&(e={}),Object(r.a)({},e)),getGroupList(e){var{displayAllGroup:t,groupList:o=[]}=e||{},r=[...o];return t&&(r=[{alias:"",title:"全部",displayTitle:"全部"},...o]),r},renderClassWrap(e){var{menuPosition:t,menuType:o,menuWrap:r,templateType:s}=e||{};return 1===s?"edu-goods-group template_type"+(s||0):"edu-goods-group menu_position"+(t||0)+" menu_type"+(o||0)+" menu_wrap"+(r||0)+" template_type"+(s||0)},setActiveTab(e){var{index:t=0}=e.currentTarget.dataset;this.setData({currentGroup:t})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/course-group/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/course/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/course/index.js';	define("packages/async-usecenter/components/showcase/course/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("sO4E",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QcoY:function(t,e,s){s.d(e,"a",function(){return a}),s.d(e,"b",function(){return i});var o=s("9KEa");function a(t,e){if(!t)return"";var s=new Date(t),o=s.getFullYear(),a=s.getMonth()+1,i=s.getDate(),r=(a<10?"0"+a:a)+"-"+(i<10?"0"+i:i);return e?o+"-"+r:r}function i(){var t=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:e}=Object(o.b)();return!t||"ios"!==e}},sO4E:function(t,e,s){s.r(e);var o=s("Fcif"),a=s("jA1y"),i=s("lZq6"),r=s("GXW/"),n=s("QcoY"),d=s("w4K4"),c=s("v6dD"),u=getApp();Component({options:{addGlobalClass:!0},type:"knowledge-goods",behaviors:[i.a,r.a],properties:{componentData:{type:Object,observer(){this.updateContent()},value:{}},kdtId:{type:String}},data:{itemType:"knowledge-goods",showAllGoodsEntry:!0,title:"课程",displayTitleBar:1,goodsFromMode:0,maxNewestGoods:6,goodList:[],goodsFrom:"",goodsPadding:10,goodsRadius:0,goodsStyle:0,imgSize:0,listMode:0,pageMargin:15,textAlign:1,textStyle:0,displayContent:[],classWrap:"cap-knowleadge-item",isGoodsCanBuy:!0,fontSizes:{title:0,subtitle:0,price:0},courseType:2},methods:{showPriceInfo:()=>Object(n.b)(),updateContent(){var t=this.data.componentData.knowledgeGoodsData;"group"!==t.goodsFrom&&t.displayContent.sort(),u.getShopTheme().then(e=>{this.setData(Object(o.a)({itemType:"knowledge-goods",classWrap:"cap-knowleadge-item goods-text-style"+t.textStyle+" goods-radius"+t.goodsRadius+" "+d.a[t.listMode],isGoodsCanBuy:this.showPriceInfo(),fontSizes:this.getFontSizes(t),themeColor:e.colors["main-bg"]},t),()=>{var{goodsFrom:t}=this.data;switch(t){case"course":this.getAllCourseList();break;case"column":this.getPaidContentList("columnlist");break;case"content":this.getPaidContentList("contentlist");break;case"live":this.getPaidContentList("livelist");break;case"group":this.getGroupList();break;case"classLive":this.getPaidContentList("livelist");break;default:this.getAllCourseList();}})})},getGroupList(){var t=this.data.componentData.knowledgeGoodsData,{groupList:e}=t;if(e&&e.length){var{kdtId:s}=this.data,o=u.getBuyerId();return Object(a.c)({path:"wscshop/edu/course/group/findItemGroupPageForWym.json",data:{kdtId:s,pageNumber:1,buyerId:o,alias:e[0].alias||"",pageSize:t.maxNewestGoods||9}}).then(t=>{if(t&&t.content){var e=this.transformResult(t.content);this.setData({goodList:this.getShowPrice(e)})}})}},getFontSizes(t){var{listMode:e=0}=t,s={title:0,subtitle:0,price:0};switch(e){case 0:s={title:16,price:16};break;case 1:case 3:case 4:s={title:14,price:14};break;case 2:case 5:s={title:12,price:14};break;default:s={title:16,price:16};}return s},getGoodsFrom(t){switch(t){case 1:return"column";case 2:return"content";case 4:return"live";case 10:return"course";default:return"";}},getDisplayContent(t){var{knowledgeGoodsData:e={}}=this.data.componentData,{displayContent:s={}}=e;switch(t){case 1:return s.column;case 2:return s.content;case 4:return s.live;case 10:return s.course;default:return"";}},getShowPrice(t){return[].concat(t).map(t=>(t.showPrice=2!==t.sellerType?t.price?"¥"+t.price/100:"免费":"","classLive"===this.data.goodsFrom||t.buyStatus&&(t.buyStatus.isBought?t.showPrice="已购买":t.buyStatus.isFree?t.showPrice="免费试读":t.buyStatus.isFreeForVip?t.showPrice="会员免费":(t.buyStatus.isGroupOn||t.buyStatus.isVipDiscount)&&(t.showPrice=t.buyStatus.price?"¥"+t.buyStatus.price/100:"免费")),t))},getAllCourseList(){var{goodsFromMode:t,goodList:e,kdtId:s,courseType:o=2}=this.data,i={};i=t&&e.length?{kdtId:s,aliases:e.map(t=>t.alias).join(",")}:{kdtId:s,pageNumber:1,pageSize:this.data.maxNewestGoods},0===t&&(i.courseType=o),1===t&&(i.source=1),Object(a.c)({path:"/wscshop/edu/course/v2/findPageForWym.json",data:i}).then(t=>{if(t&&t.content&&t.content.length){var e=this.transformResult(t.content);this.setData({goodList:this.getShowPrice(e)})}})},getPaidContentList(t){var{goodsFromMode:e,goodList:s,kdtId:o,goodsFrom:i}=this.data,r={};r=e?{kdtId:o,ids:s.map(t=>t.id).join(","),source:1}:{kdtId:o,pageNumber:1,pageSize:this.data.maxNewestGoods},"live"!==i&&"classLive"!==i||(r.liveQueryScene="live"===i?1:2),Object(a.c)({path:"/wscshop/showcase/knowledge/"+t,data:r}).then(t=>{if(t&&t.length){var e=this.transformResult(t);this.setData({goodList:this.getShowPrice(e)})}})},transformResult(t){return t&&t.length?t.filter(t=>null!=t).map(t=>(t.goodsFrom="group"!==this.data.goodsFrom?this.data.goodsFrom:this.getGoodsFrom(t.type),t.displayContent="group"!==this.data.goodsFrom?this.data.displayContent:this.getDisplayContent(t.type),t.kdtId=this.data.kdtId,t.liveStartAt&&(t.liveStartAt=this.getTimeStamp(t.liveStartAt,"classLive"===this.data.goodsFrom?"YYYY-MM-DD HH:mm:ss":"MM-DD HH:mm:ss")),t.courseStartAt&&(t.courseStartAt=this.getCourseTimeStamp(t.courseStartAt)),t.courseEndAt&&(t.courseEndAt=this.getCourseTimeStamp(t.courseEndAt)),t)):t},getCourseTimeStamp:t=>"number"==typeof t?Object(c.b)(new Date(t),"YYYY-MM-DD"):Object(c.b)(t.replace(/-/g,"/"),"YYYY-MM-DD"),getTimeStamp:(t,e)=>(void 0===e&&(e="MM-DD HH:mm:ss"),"number"==typeof t?Object(c.b)(new Date(t),e):Object(c.b)(t.replace(/-/g,"/"),e)),goToAllColumn(){var t="",{goodsFrom:e}=this.data,s=this.data.componentData.knowledgeGoodsData,{groupList:o=[]}=s,a=o.length&&o[0].alias||"";switch(e){case"course":t="/packages/edu/webview/index?targetUrl="+encodeURIComponent("https://h5.youzan.com/wscvis/edu/all-course?kdt_id="+u.getKdtId());break;case"column":t="/packages/paidcontent/list/index?type=column";break;case"content":t="/packages/paidcontent/list/index?type=content";break;case"live":t="/packages/paidcontent/list/index?type=live";break;case"group":t="/packages/edu/webview/index?targetUrl="+encodeURIComponent("https://h5.youzan.com/wscvis/edu/course-group?alias="+a+"&kdt_id="+u.getKdtId());break;case"classLive":t="/packages/paidcontent/list/index?type=classLive";break;default:t="";}wx.navigateTo({url:t})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/course/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/cube/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/cube/index.js';	define("packages/async-usecenter/components/showcase/cube/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("e9/v",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,t,i){i.d(t,"a",function(){return n}),i.d(t,"b",function(){return h});var a=i("taYb"),r=i("7WUL");function n(e){var{extraData:t={}}=e;return{linkType:"weapplink"===e.linkType&&2==t.linkType?"otherWeapp":e.linkType||"",appId:t.otherWeappAppid||"",path:t.otherWeappLink||"",useShortLink:+t.useShortLink||0,shortLink:t.shortLink||""}}var h=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var i=r.c.concat([void 0,"",...t]);e=a.a.toCamelCase(e);var{linkType:n,linkUrl:h}=e;return i.indexOf(n)>=0||"link"===n&&/mp.weixin.qq.com\/s/.test(h)}},"e9/v":function(e,t,i){i.r(t);var a=i("Fcif"),r=i("a1Mm"),n=i("taYb"),h=i("9KEa"),o=i("lZq6"),s=i("GXW/"),d=i("PVBr"),c=i("94yW"),g=i("7WUL"),l=i("Yfvy"),m=i("O09k");Component({behaviors:[d.a,o.a,s.a],attached(){this.initComponentData()},methods:{initComponentData(){var{componentData:e={}}=this.data,t=n.a.toCamelCase(e),{borderWidth:i,width:r,height:o,items:s=[],isCustom:d,pageMargin:c=0}=t;if(0!==s.length&&!this.isAllLinkInvalid(s)){var g=Object(h.b)(),{windowWidth:l=375}=g,m=l+i-2*c,u=Math.ceil(m/r),v=u;d&&1===o&&(v=this.getPerHeight(s,u));var p=s[0]||{},b=d&&p.imageWidth&&p.imageHeight?p.imageHeight/p.imageWidth*(u-i)+i:u*o;this.setData(Object(a.a)({},t,{height:b,width:m,items:this.getFormatedItems(s,u,v,i,c,d,b)}))}},isAllLinkInvalid(e){var t=Object.values(g.d);return e.every(e=>!Object(c.b)(e,t))},getPerHeight(e,t){var[i]=e;if(i){var a=t*i.width/i.imageWidth;return Math.ceil(i.imageHeight*a)}return t},getFormatedItems:(e,t,i,n,h,o,s)=>e.map(e=>{var{imageUrl:d=""}=e,g=t*e.height-n;return Object(a.a)({},e,Object(c.a)(e),{imageUrl:Object(r.a)(d,"!730x0.jpg"),showWidth:t*e.width-n,showHeight:o?s-n:g,showLeft:h+t*e.x,showTop:i*e.y})}),handleNavigate(e){var{index:t=0,imageurl:i}=e.currentTarget.dataset,{items:r=[],componentData:h={}}=this.data,o=r[t],s=Object(l.b)(h.type,this.getCloudLoggerInfo({imageUrl:i})),{linkType:d,linkId:c}=o;if("video_number"!==d||!Object(m.a)(c)){var g={banner_id:this.getBannerId(t+1)},u=Object(a.a)({},g,s);this.ensureAppLogger("click_content",u),this.navigateIncludeShelf(n.a.toSnakeCase(o),g)}},handleContactBack(e){var{detail:t={}}=e;this.triggerEvent("contactback",t)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/cube/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/goods-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/goods-recommend/index.js';	define("packages/async-usecenter/components/showcase/goods-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MMmR",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{MMmR:function(e,o,t){t.r(o);var a=t("OPDa"),n=t("taYb"),i=t("KxQo"),r=t("lZq6");Component({behaviors:[r.a],properties:{componentData:{type:Object,value:{}},componentIndex:{type:Number,value:-1},pageRandomNumber:String},data:{layoutConfig:{},titleConfig:{},bizName:"",goodsNumber:6,componentLoggerType:""},attached(){this.initBaseConfig()},methods:{initBaseConfig(){var{componentData:e,componentIndex:o}=this.data,{goodsComponents:t,titleComponents:a}=n.a.toCamelCase(e),{countType:i=0,goodsNumberV2:r=6}=t,{source:s=0,showTitleComponent:m=1}=a,u={showTitleComponent:1==+m,title:a.title,showMethod:a.showMethod,subTitle:a.subTitle,backgroundColor:a.backgroundColor};this.setData({titleConfig:u,layoutConfig:t,bizName:this.getBizName(+s),goodsNumber:0==+i?r:30,componentLoggerType:"recommend."+(o+1)})},getBizName(e){var o=a.a.getPageSpmTypeId(),t="f";return o&&(t=o.split(".")[0]),0===e?i.a[t]||i.a.f:i.b[e]}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/goods-recommend/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/goods/index.js';	define("packages/async-usecenter/components/showcase/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aHSU",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aHSU:function(e,t,a){a.r(t);var o=a("Fcif"),i=a("taYb"),s=a("rDSc"),r=a("2wjL"),n=a("lCVF"),l=a.n(n),d=a("cqgp"),m=a("yUfZ"),g=a("GFa9"),h=a("94rf"),c=a("lZq6"),p=a("GXW/"),u=a("Yfvy"),v=a("vKc2"),y=a("WEVV"),f=a("gElC");Component({behaviors:[c.a,p.a,y.a,f.a],properties:{componentData:{type:Object,value:{},observer(e){this.setObserveComponentData(e)}},exhibitionTag:Boolean,isAsync:Boolean,redirectType:{type:Number,value:3},openSwipePagination:{type:Boolean,value:!0},needLoggerParams:{type:Boolean,value:!1},skeletonNumber:{type:Number,value:0},templateId:{type:Number,value:0}},data:{isShowMore:!1,goodsData:{},curGoodsList:[],loading:!1,needLoadMore:!0,loadingMore:!1,page:1,isPullDownRefresh:!1,moreUrl:"",curSkeletonNumber:0,hasRankInfoDTO:!1},attached(){this.setData(this.getComponentData())},methods:{getComponentData(){var{componentData:e}=this.data,t=i.a.toCamelCase(e),{goodsFrom:a,intelligentSortConfig:o={},showSoltOutDisplay:s}=t,r=+a===v.b.GOODS_LIST,n=this.checkIsSwipeLayout(t.layout),l=this.computeInfoData(t);t.showUmpAmbience&&(l.showOriginPrice=!0);var d={infoData:l,goodsData:t,isShowMore:!1,loading:!1,needLoadMore:!0,loadingMore:!1,page:1,isFromGoodsList:r,isSwipeLayout:n,intelligentSortConfig:o,showSoltOutDisplay:s};return void 0!==s&&(d.showSoltOutDisplay=s),d},onPullDownRefresh(){if(!this.isComponentHide){var{isAsync:e}=this.data;e&&this.setData({isPullDownRefresh:!0},()=>{this.setObserveComponentData()})}},setObserveComponentData(e){e=e||this.data.componentData;var{isAsync:t,needLoggerParams:a}=this.data;if(t)this.setData(Object(o.a)({curGoodsList:[]},this.getComponentData()),()=>{var{isSwipeLayout:e,isPullDownRefresh:a}=this.data;t&&(e||a)&&this.handleLoadMore()});else{var s=i.a.toCamelCase(e),r=[];this.checkHasRankInfoDTO(s.goods||[]);var n=s.goods.map((e,t)=>((e=this.computedUmpAmbience(e)).loggerParams?e.loggerParams=i.a.toSnakeCase(e.loggerParams||{}):a&&(e=this.setGoodsItemLoggerParams(e,t),r.push(e.loggerParams)),e=this.setSalesManRebateInfo(e),(e=this.setMenberDiscount(e)).isSoldout=2==+e.soldStatus&&0!=+e.buyWay,e));this.setData({curGoodsList:n,"goodsData.showSoldNum":s.showSoldNum||!1,"infoData.showSoldNum":s.showSoldNum||!1}),r.length&&this.ensureAppLogger("view",r)}},handleGoodsBuy(e){e.detail.alias&&this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){var{loggerParams:t=null,url:a="",alias:o}=e.detail,i=a;if(!v.c.test(a)&&t||(i="/pages/goods/detail/index?alias="+o),e.detail.activityInfos&&e.detail.activityInfos.length){var{type:s,activityId:n,activityAlias:l}=e.detail.activityInfos[0];"helpCut"===s&&(i=r.a.add(i,{activityId:n,type:s})),"seckill"===s&&(i=r.a.add(i,{type:s,activityId:l}))}g.a.navigate({url:i})},setGoodsItemLoggerParams(e,t,a){void 0===a&&(a="0");var i=this.getBannerId(t+1),{componentData:s}=this.data,{rankNo:n,rankType:l}=e.rankInfoDTO||{},d={};n&&l&&(d={rank_no:n,rank_type:l});var m=Object(u.b)(s.type,this.getCloudLoggerInfo(e)),g=Object(o.a)({goods_id:e.id,item_id:e.id,item_type:"goods",banner_id:i,good_title:e.title,alg_id:a},this.getComponentLoggerExtraParams(),m,d);return e.loggerParams=g,e.isSoldout=2==+e.soldStatus&&0!=+e.buyWay,e.origin?e.originPrice=e.origin:+e.activityPrice<+e.price&&(e.originPrice=e.price),e.preUrl="/pages/goods/detail/index?alias="+e.alias,e.price=e.activityPrice,(e=this.computedUmpAmbience(e)).url=r.a.add(e.preUrl,Object(o.a)({banner_id:i,alg_id:a,rank_no:n,rank_type:l},this.getComponentLoggerExtraParams(),d)),e},fetchGoodsList(){var{loading:e,needLoadMore:t,page:a,componentData:r={},goodsData:n,kdtId:l,isAsync:d,offlineId:g,isPlugin:c,isPullDownRefresh:p,isFromGoodsList:u,isSwipeLayout:y,templateId:f}=this.data;if(!e&&t&&d){var{goodsFrom:S,goodsList:b={},goodsIds:x=[],goodsNumberV2:C,goodsNumber:D,intelligentSortConfig:L={},showSoltOutDisplay:I}=i.a.toCamelCase(r),O=+(C||D||0),{id:T}=b,{layout:P,showUmpAmbience:w}=n,k=this.getPageSize(P),A=(a-1)*k,M=x.slice(A,A+k).join(","),_=O<k?O:k,N=u?_:M.length,R=this.getSkeletonNumber(P),E=N>R?R:N;if(u||0!==M.length){var j=x.join(","),G=x.join(","),F=k;if(L.pageSize=F,u||L.showIntelligentSort!==v.d.SHOW_INTELLIGENT_SORT.OPEN&&I!==v.k.OPEN||(L.isShowAll===v.d.IS_SHOW_ALL.CUSTOM&&(G=x.slice(0,L.goodsNumber).join(",")),0!==F))return this.setData({curSkeletonNumber:E,loading:!y}),h.a({tagId:T,page:a,pageSize:_,goodsIds:M,goodsFrom:S,kdtId:l,offlineId:g,goodsNumber:O,needActivity:w?1:0,intelligentSortConfig:L,showSoltOutDisplay:I,allGoodsIds:j,activityPriceIndependent:1,templateId:f}).then(e=>{var{list:t=[],has_more:r,alg_id:n}=e,l="";if(u&&r){var{title:d="",alias:g="",url:h=""}=b,{url:f}=Object(m.a)("tag",{link_title:d,alias:g,link_url:h});l=f}else if(!u&&y){var{url:S}=Object(m.a)("allgoods",{link_title:"查看全部"});l=S}var C={},D=i.a.toCamelCase(t),I=[];D.map((e,t)=>{var a=this.setGoodsItemLoggerParams(e,t,n),o="",{labelViewModel:{labelGroupModels:i=[]}={}}=e;return i.length>0&&i.some(e=>{var t,{labelModels:a=[],type:i}=e;return"关键"===v.f[i]&&a.length>0&&(o=(null==(t=a[0])?void 0:t.name)||"",!0)}),e.keyLabel=o,I.push(a.loggerParams),a}),this.ensureAppLogger("view",I);var T,P=1===a?[]:this.data.curGoodsList||[],w=P.length;this.checkHasRankInfoDTO(D);for(var A=0;A<D.length;A++){D[A]=this.setSalesManRebateInfo(D[A]),D[A]=this.setMenberDiscount(D[A]);var M=A+w,_="curGoodsList["+M+"]";P[M]||(C[_]=Object(s.a)(D[A],["id","buy_url","image_id","total_stock","postage","picture","pre_sale_type"]),C[_].goodsId=D[A].id)}T=p&&1===a?{curGoodsList:D}:Object(o.a)({},C);var N,R=a*k,E=x.slice(R,R+k);u?N=O-R>0&&r:(N=E&&0!==E.length,u||L.showIntelligentSort!==v.d.SHOW_INTELLIGENT_SORT.OPEN||L.isShowAll!==v.d.IS_SHOW_ALL.CUSTOM||(N=0!==G.split(",").slice(R,R+k).length));var j=r&&0!==t.length&&!c&&!N&&!y;this.handleLoadEnd(Object(o.a)({},T,{moreUrl:l,isPullDownRefresh:!1,page:a+1,needLoadMore:!!N,isShowMore:!!j})).then(()=>{if(y){if(0===t.length)return void this.handleLoadMore();this.selectComponent("#cap-goods-layout").setSwipeStatus({loading:!1,swipeFinished:!N,isPullDownRefresh:p})}})}).catch(()=>{setTimeout(()=>{this.handleLoadEnd()},100)});this.handleLoadEnd()}else this.handleLoadEnd()}},computedUmpAmbience(e){var{showUmpAmbience:t=!1}=this.data.goodsData,{activityInfos:a=[]}=e;return a&&a.length?(this.data.infoData&&!this.data.infoData.showTags&&this.setData({"infoData.showTags":!0}),t?(e.tagsList=a.filter(e=>v.i.indexOf(e.type)<0),e.tagsList=this.computedPostageActivity(e.tagsList),e=this.computedPriceActivity(e),e=this.computedMenberActivity(e)):this.computedTags(e)):e},computedTags(e){var{activityInfos:t=[]}=e;return t&&t.length>=1&&(e.tagsList=t.map(t=>{var{type:a,labelThemeType:o,activityAlias:i,activityId:s}=t;return t.theme=o,t.theme===v.l.other&&(t.color=v.m),a===v.e.SECKILL&&i&&(e.preUrl="/packages/goods/seckill/index?alias="+i),a===v.e.HELPCUT&&s&&(e.preUrl=r.a.add("/packages/goods/help-cut/index",{alias:e.alias,activityId:s,type:"helpcut"})),t})),e=this.computedMenberActivity(e)},checkHasRankInfoDTO(e){if(!this.data.hasRankInfoDTO){var t=e.some(e=>e.rankInfoDTO&&0!==Object.keys(e.rankInfoDTO).length);this.setData({hasRankInfoDTO:t})}},setSalesManRebateInfo(e){var{rankNo:t,rankType:a}=e.rankInfoDTO||{},o="";t&&a&&(o="本店"+v.j[a]+"第"+t);var{maxCommissionStr:i}=Object(d.a)({profitRange:[e.salesmanRebateMaxPrice],commissionSendType:e.salesmanCommissionSendType,commissionConfigDTO:e.salesmanCommissionConfigDTO,customPointsName:e.customPointsName}),s=!!i,r=!!+e.guideCommission;if(e.showExtra=s||e.extension&&(e.extension.openSalesmanBooth||e.extension.openGuideBooth)||this.data.hasRankInfoDTO||r,e.extra=[],e.showExtra)if(s&&!o)e.extra.push({text:"最高赚 "+i});else if(!r||s||o)this.data.hasRankInfoDTO&&e.extra.push({text:o,color:"var(--icon, #323233)"});else{var n=l()(Number(e.guideCommission));e.extra.push({text:"预计赚"+n+"元"})}return e},setMenberDiscount(e){if(e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra.find(e=>e.text&&""!==e.text.trim()))return e;var t=!!e.showRecommendedCard,a=!!e.recommendedCard;return t&&(e.showExtra=!0),e&&e.extra&&Array.isArray(e.extra)&&0===e.extra.length&&a?e.extra.push({text:e.recommendedCard,color:"#999999"}):e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra[e.extra.length-1]&&a?(e.extra[e.extra.length-1].text=e.recommendedCard,e.extra[e.extra.length-1].color="#999999"):(e.extra=[],a&&e.extra.push({text:e.recommendedCard,color:"#999999"})),e},computedPostageActivity(e){var t={},a=[],o=[];return e.map((e,i)=>{if(e.type===v.a.MEET_REDUCTION||e.type===v.a.POSTAGE_FREE){var{postageFreeType:s}=e;if(t[0])return a.push(i),e;0==+s&&(a=[...a,...o]),+s>0&&o.push(i),t[s]?+e.postageFreeThreshold>=t[s].postageFreeThreshold?a.push(i):(a.push(t[s].index),t[s]={postageFreeThreshold:+e.postageFreeThreshold,index:i}):t[s]={postageFreeThreshold:+e.postageFreeThreshold,index:i}}return e}).filter((e,t)=>a.indexOf(t)<0)},computedPriceActivity(e){var{activityInfos:t=[]}=e,a=t.filter(e=>v.i.indexOf(e.type)>-1);if(!a.length)return e;var{originPrice:o,priceLabel:i,activityPrice:s}=a[0];return e.originPrice=o?parseFloat(+o/100).toFixed(2):e.originPrice,e.price=s?parseFloat(+s/100).toFixed(2):e.price,e.tagsList.unshift({label:i,theme:"primary"}),e},computedMenberActivity:e=>(e.tagsList.find(e=>{var{type:t}=e;return v.g.includes(t)})&&(e.tagsList=e.tagsList.filter(e=>{var{type:t}=e;return!v.h.includes(t)})),e),handleLoadEnd(e){return void 0===e&&(e={}),new Promise(t=>{this.setData(Object(o.a)({},e,{curSkeletonNumber:0,loading:!1,loadingMore:!1}),()=>{t()})})},handleLoadMore(){var{loading:e,needLoadMore:t,loadingMore:a,isAsync:o}=this.data;o&&!e&&t&&!a&&this.setData({loadingMore:!0},()=>{this.fetchGoodsList()})}}})},cqgp:function(e,t,a){var o=function(){return(o=Object.assign||function(e){for(var t,a=1,o=arguments.length;a<o;a++)for(var i in t=arguments[a])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};t.a=function(e){var t=e.profitRange,a=void 0===t?[]:t,i=e.commissionSendType,s=void 0===i?0:i,r=e.customPointsName,n=void 0===r?"积分":r,l=e.commissionConfigDTO,d=a[0],m=a[1],g=function(e){var t=e.sendType,a=e.pointsName,o=e.config,i=e.maxCommission,s=e.minCommission,r=!!t;if(r&&o){var n=o.everyMoneyFen,l=void 0===n?0:n,d=o.points,m=void 0===d?0:d;i=parseInt(String(Math.floor(i/l)*m),10),s=parseInt(String(Math.floor(s/l)*m),10)}else i/=100,s/=100;return{maxCommissionStr:r?""+i+a:"¥"+i,minCommissionStr:r?""+s+a:"¥"+s,maxCommissionAmount:i,minCommissionAmount:s}}({sendType:s,pointsName:n,config:l,maxCommission:m=m||d,minCommission:d}),h=g.maxCommissionStr,c=g.minCommissionStr,p=g.maxCommissionAmount,u=p!==g.minCommissionAmount,v={commissionText:"分享后最高赚"+h,commissionRangeText:"分享后预计可赚 "+c+" - "+h,commissionRange:a,maxCommission:p,unit:n,maxCommissionStr:p>0?h:"",isMultiCommission:u};return o(o({},v),{compatibleCommissionText:u?v.commissionRangeText:v.commissionText,compatibleCommission:u?c+" - "+h:h})}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/goods/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/guang-live/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/guang-live/index.js';	define("packages/async-usecenter/components/showcase/guang-live/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("G5sh",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{G5sh:function(a,e,t){t.r(e);var r=t("Fcif"),i=t("2wjL"),s=t("a1Mm"),d=t("hHpg"),o=t("3P8R"),c=t("lZq6"),n=t("yEWV");function u(a){var{id:e,state:t,kdtId:r,coverUri:s}=a,{statusType:d}=Object(o.a)({state:t}),c="unstarted"===d?"/packages/live/detail/index":"/packages/main/live-room/index";return i.a.add(c,{id:e,coverUri:s,guangRelationKdtId:r,from:"wsc"},!0)}Component({behaviors:[c.a],attached(){var{componentData:a}=this.data,{roomId:e}=a||{};(e?Object(n.b)(e):Object(n.a)(this.data.kdtId)).then(a=>{if(a){var e=Object(s.a)(a.coverUri,"!210x0.jpg");this.setData(Object(r.a)({},a,{loaded:!0,coverUri:e}))}else this.setData({loaded:!0,empty:!0})})},methods:{onClick(){wx.navigateToMiniProgram({appId:"wxa2e624400134d690",path:u(this.data),fail(){Object(d.a)("跳转失败")}})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/guang-live/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/image/index.js';	define("packages/async-usecenter/components/showcase/image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zHyw",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,a,t){t.d(a,"a",function(){return s}),t.d(a,"b",function(){return o});var i=t("taYb"),r=t("7WUL");function s(e){var{extraData:a={}}=e;return{linkType:"weapplink"===e.linkType&&2==a.linkType?"otherWeapp":e.linkType||"",appId:a.otherWeappAppid||"",path:a.otherWeappLink||"",useShortLink:+a.useShortLink||0,shortLink:a.shortLink||""}}var o=function(e,a){void 0===e&&(e={}),void 0===a&&(a=[]);var t=r.c.concat([void 0,"",...a]);e=i.a.toCamelCase(e);var{linkType:s,linkUrl:o}=e;return t.indexOf(s)>=0||"link"===s&&/mp.weixin.qq.com\/s/.test(o)}},zHyw:function(e,a,t){t.r(a);var i=t("Fcif"),r=t("a1Mm"),s=t("taYb"),o=t("lZq6"),n=t("GXW/"),g=t("PVBr"),d=t("94yW"),l=t("34aL"),c=t("pNNE"),h=t("J5ux"),p=t("tuFO"),u=t.n(p),m=t("9Bnu"),v=t("jjul"),b=t("RY8z"),f=t("7WUL"),y=t("Yfvy"),k=t("O09k"),j=t("/Ms5"),_=1,O=2;Component({behaviors:[g.a,o.a,n.a],data:{images:[],guideInfo:{display:!1},hasMobile:!1},async attached(){var e=await Object(m.a)(),{componentData:a}=this.data,t=s.a.toCamelCase(a),{subEntry:o=[]}=t;o=o.filter(e=>{e.imageUrl&&(e.imageUrl=Object(r.a)(e.imageUrl,"!730x0.jpg")),"hotarea"===e.linkType&&(e.hotAreas=e.hotAreas||[],e.hotAreas.forEach(e=>{Object.assign(e,Object(d.a)(e))}));var a=this.getValuesOfObject(f.d);return Object(d.b)(e,["hotarea"].concat(a))}),this.sendLogger(o,this.logText(t.showMethod)),this.setData(Object(i.a)({},t,{images:o,hasMobile:e.mobile}))},methods:{getValuesOfObject(e){var a=[];return Object.keys(e).forEach(t=>{a.push(e[t])}),a},sendLogger(e,a){var t=[];e.forEach((e,r)=>{e.loggerParams=Object(i.a)({index:r+1,banner_id:this.getBannerId(r+1),item_id:e.alias,item_type:a,component:a},this.getComponentLoggerExtraParams()),e.hotAreas&&e.hotAreas.length&&e.hotAreas.forEach(a=>{a.loggerParams=e.loggerParams}),t.push(e.loggerParams)}),this.ensureAppLogger("logger",{et:"view",ei:"view",en:"内容曝光",params:{view_objs:t}})},logText(e){return this.isImageTextNav(e)?"image_nav":"image_ad"},isImageTextNav:e=>+e===h.c.textNav||+e===h.c.imageNav,getExtraParamsByMethod(e){var{showMethod:a,slideSetting:t}=e,i={components_style_show_method:e.showMethod};return this.isImageTextNav(a)&&(i.components_style_slide_setting=t),i},handleImageClick(e){var{detail:a}=e,{componentData:t}=this.data,r=s.a.toCamelCase(t),o=this.getExtraParamsByMethod(r),n=Object(y.b)(t.type,this.getCloudLoggerInfo(a)),{linkType:g,linkId:d,alias:l}=a,c=Object(i.a)({banner_id:a.loggerParams.banner_id},o),h=Object(i.a)({},c,n);if(this.ensureAppLogger("click_content",h),"coupon"!==g)"video_number"===g&&Object(k.a)(d)||("video_number_dynamic"!==g?this.navigateIncludeShelf(s.a.toSnakeCase(a),c):Object(j.a)(a));else{var{kdtId:p}=this.data;this.getCoupon(l,d,p)}},handleContactBack(e){var{detail:a={}}=e;this.triggerEvent("contactback",a)},getCoupon(e,a,t,r){void 0===r&&(r=_);var{guideInfo:s,componentData:o}=this.data,{risk_type:n,risk_alias:g}=o||{};c.a.receiveCoupon({groupId:a,alias:e,source:"wap_showcase",kdtId:t,pageAlias:g,pageType:n}).then(o=>{var{need_guide:n}=o;if(n){var g=u()("/wscump/coupon/fetch?alias="+e+"&shopAutoEnter=1","h5",t),{guide_type:d,guide_target_alias:c}=o,{confirmButtonText:h,weappUrl:p}=Object(l.a)({guide_type:d,guide_target_alias:c,redirectUrl:g,kdtId:t});if(r===_){var m={title:d===v.b.BenefitCard?"获得权益卡即可领券":"开通会员即可领券",message:"当前身份不满足领取条件",confirmButtonText:h,display:!0,weappUrl:p};this.ensureAppLogger("logger",v.e[d]),this.setData({guideType:d,guideInfo:m,alias:e,linkId:a,kdtId:t})}r===O&&(this.setData({guideInfo:Object(i.a)({},s,{display:!1})}),b.a.navigate({url:p}))}else wx.showToast({title:"领取成功"})}).catch(e=>Object(l.b)(e))},dialogCancel(){var{guideInfo:e}=this.data;this.setData({guideInfo:Object(i.a)({},e,{display:!1})})},dialogConfirm(){var{guideInfo:e,guideType:a}=this.data;this.ensureAppLogger("logger",v.d[a]),this.setData({guideInfo:Object(i.a)({},e,{display:!1})}),setTimeout(()=>{b.a.navigate({url:e.weappUrl||""})},500)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/image/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/line/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/line/index.js';	define("packages/async-usecenter/components/showcase/line/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AsRT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{AsRT:function(e,s,r){r.r(s);var a=r("Fcif"),t=r("lZq6"),i=r("PsFU");Component({behaviors:[t.a],attached(){var e=Object(i.a)(this.properties.componentData,{booleanKeys:["hasPadding"]});this.setData(Object(a.a)({},e))}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/line/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/link/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/link/index.js';	define("packages/async-usecenter/components/showcase/link/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DJ4Y",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{DJ4Y:function(e,a,r){r.r(a);var i=r("2wjL"),t=r("lZq6"),n=r("GXW/"),s=r("yUfZ");Component({behaviors:[t.a,n.a],data:{links:[]},attached(){this.setData({links:this.convertLinks()})},methods:{convertLinks(){var{componentData:e}=this.data;return(e.link_arr||[]).filter(e=>{var{link_type:a}=e;return["goods","feature","link"].indexOf(a)>=0}).map((e,a)=>{var{alias:r,link_type:t,link_title:n,link_url:l}=e,u="",d=this.getBannerId(a+1);return u=r||"feature"!==t?Object(s.a)(t,e).url:l.indexOf("alias=")>0?"/packages/home/feature/index?alias="+l.replace(/.*\?alias=(.*)/,"$1"):"/packages/home/feature/index?alias="+l.replace(/.*\/feature\/(.*)/,"$1"),{linkTitle:n,linkUrl:u=i.a.add(u,{banner_id:d})}})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/link/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/live/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/live/index.js';	define("packages/async-usecenter/components/showcase/live/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HXdh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HXdh:function(t,e,s){s.r(e);var i=s("Fcif"),a=s("jA1y"),o=s("lZq6"),n=s("QcoY");Component({options:{addGlobalClass:!0},type:"live",behaviors:[o.a],properties:{componentData:{type:Object,value:{}},kdtId:{type:String}},data:{itemType:"content",title:"",showTitle:!1,showTitleAll:!1,list:[],slots:[],statusText:[],statusColor:[]},attached(){var t=this.data.componentData;this.setData({itemType:"live",title:t.title||t.name||"",showTitle:1===parseInt(t.show_title,10),showTitleAll:1===parseInt(t.show_title_all,10),list:[],slots:{status:!0,label:!0},statusText:["已删除","未开始","直播中","回看"],statusColor:["","primary","danger",""]}),this.getLiveList(t)},methods:{showPriceInfo:()=>Object(n.b)(),getLiveList(t){"custom"===t.content_from&&(t.ids=t.sub_entry.map(t=>t.id).join(",")),Object(a.c)({path:"/wscshop/showcase/knowledge/livelist",data:{source:"custom"===t.content_from?1:0,ids:t.ids?t.ids:"",kdt_id:this.data.kdtId,pageSize:6,liveQueryScene:1}}).then(t=>{this.setData({list:this.parseLiveData(t)})})},parseLiveData(t){return t.filter(t=>null!=t).map(t=>(t.showPriceInfo=this.showPriceInfo(),Object(i.a)({},t)))},goToAllLive(){wx.navigateTo({url:"/packages/paidcontent/list/index?type=live"})}}})},QcoY:function(t,e,s){s.d(e,"a",function(){return a}),s.d(e,"b",function(){return o});var i=s("9KEa");function a(t,e){if(!t)return"";var s=new Date(t),i=s.getFullYear(),a=s.getMonth()+1,o=s.getDate(),n=(a<10?"0"+a:a)+"-"+(o<10?"0"+o:o);return e?i+"-"+n:n}function o(){var t=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:e}=Object(i.b)();return!t||"ios"!==e}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/live/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/member-goods/components/price-label/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/member-goods/components/price-label/index.js';	define("packages/async-usecenter/components/showcase/member-goods/components/price-label/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("adXT",Object.assign({},require("~/c.js").modules,{adXT:function(s,a,t){t.r(a);var e=t("Xq7Z");Component({properties:{goodsInfo:{type:Object,value:{}},layout:Number,showcaseClass:String},options:{styleIsolation:"apply-shared"},externalClasses:["custom-class"],attached(){var s=+this.data.layout;this.setData({layoutClass:e.h[s]})}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/member-goods/components/price-label/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/member-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/member-goods/index.js';	define("packages/async-usecenter/components/showcase/member-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mqlr",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{mqlr:function(e,o,t){t.r(o);var a=t("Fcif"),s=t("taYb"),r=t("2wjL"),i=t("jmjq"),n=t.n(i),d=t("GFa9"),l=t("5OfT"),g=t("lZq6"),h=t("GXW/"),u=t("bdZr"),m=t("WEVV"),p=t("Xq7Z");Component({behaviors:[g.a,h.a,m.a],properties:{componentData:{type:Object,value:{},observer(e){this.onPullDownRefresh(e)}},redirectType:{type:Number,value:3},openSwipePagination:{type:Boolean,value:!0},needLoggerParams:{type:Boolean,value:!1},skeletonNumber:{type:Number,value:0}},data:{isShowMore:!1,goodsData:{},infoData:{},curGoodsList:[],loading:!1,page:1,isPullDownRefresh:!1,curSkeletonNumber:0},attached(){this.setData(this.getComponentData())},methods:{getComponentData(){var{componentData:e}=this.data,o=s.a.toCamelCase(e);return{goodsData:o,isShowMore:!1,loading:!1,page:1,infoData:this.computeInfoData(o),showPriceLabel:!0}},computeInfoData(e){var o=this.computeIsSwipeOrThreeLayout(e.size),t=o?"color: #323233;height: 40px;":"color: #323233";return{showTitle:1==+e.title,showSubTitle:1==+e.showSubTitle,showPrice:1==+e.price,showBuyButton:!1,textAlignType:e.textAlignType,textStyleType:e.textStyleType,priceStyle:t,priceInfoStyle:o?"display: block":"",showOriginPrice:1==+e.showOriginPrice}},computeIsSwipeOrThreeLayout:e=>p.g.SWIPE===+e||p.g.THREE===+e,onPullDownRefresh(){this.setData({isPullDownRefresh:!0},()=>{this.setObserveComponentData()})},setObserveComponentData(){var{isPullDownRefresh:e}=this.data;e&&this.setData(Object(a.a)({curGoodsList:[]},this.getComponentData()),this.handleLoadMore)},handleGoodsItemClick(e){var{loggerParams:o=null,url:t="",alias:a}=e.detail,s=t;!u.a.test(t)&&o||(s="/pages/goods/detail/index?alias="+a),d.a.navigate({url:s})},setGoodsItemLoggerParams(e,o){var t=this.getBannerId(o+1),s=Object(a.a)({goods_id:e.goodsId,item_id:e.goodsId,item_type:"member_goods",banner_id:t},this.getComponentLoggerExtraParams());return e.loggerParams=s,e.url=r.a.add("/pages/goods/detail/index",Object(a.a)({alias:e.goodsAlias,banner_id:t},this.getComponentLoggerExtraParams())),e},fetchGoodsList(){var{loading:e,componentData:o={},goodsData:t,offlineId:a}=this.data;if(!e){var{goodsFrom:r,goods:i=[],goodsNumType:d,goodsNum:g}=s.a.toCamelCase(o),h=d===u.b?30:g,m=i.filter(e=>e&&e.goodsId).map(e=>e.goodsId),p=0==+r?m.length:h,{layout:c}=t,b=this.getSkeletonNumber(c),D=p>b?b:p;if(0!=+r||m)return this.setData({curSkeletonNumber:D,loading:!0}),l.a({pageSize:h,goodsIds:m.join(","),goodsFrom:r,offlineId:a}).then(e=>{if(e&&e.length){var o=[],t=e.map((e,t)=>{var{goodsId:a,priceDTO:s,goodsItemDTO:r}=e,i=this.setGoodsItemLoggerParams(r,t),{goodsType:d,subTitle:l,goodsTitle:g,goodsPic:h,goodsId:u,goodsAlias:m,url:p,minOriginPrice:c,strikethroughPrice:b,loggerParams:D}=i;o.push(D);var{minPrice:P}=s;return{goodsType:d,id:a,price:(P/100).toFixed(2),originPrice:b||n()(c),alias:m,goodsId:u,imageUrl:h,title:g,subTitle:l,url:p,loggerParams:D}});this.ensureAppLogger("view",o),this.handleLoadEnd({curGoodsList:t,isPullDownRefresh:!1})}}).catch(()=>{setTimeout(()=>{this.handleLoadEnd()},100)});this.handleLoadEnd()}},handleLoadEnd(e){return void 0===e&&(e={}),new Promise(o=>{this.setData(Object(a.a)({},e,{curSkeletonNumber:0,loading:!1}),()=>{o()})})},handleLoadMore(){var{loading:e}=this.data;e||this.fetchGoodsList()}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/member-goods/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/member/index.js';	define("packages/async-usecenter/components/showcase/member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vrpN",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QcoY:function(e,t,r){r.d(t,"a",function(){return s}),r.d(t,"b",function(){return n});var i=r("9KEa");function s(e,t){if(!e)return"";var r=new Date(e),i=r.getFullYear(),s=r.getMonth()+1,n=r.getDate(),o=(s<10?"0"+s:s)+"-"+(n<10?"0"+n:n);return t?i+"-"+o:o}function n(){var e=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:t}=Object(i.b)();return!e||"ios"!==t}},vrpN:function(e,t,r){r.r(t);var i=r("Fcif"),s=r("jA1y"),n=r("lZq6"),o=r("QcoY");Component({options:{addGlobalClass:!0},type:"member",behaviors:[n.a],properties:{componentData:{type:Object,value:{}},kdtId:{type:String}},data:{itemType:"member",title:"",showTitle:!1,showTitleAll:!1,list:[],hideContentSubsCount:0},attached(){var e=this.data.componentData;this.setData({itemType:"member",title:e.title||e.name||"",showTitle:1===parseInt(e.show_title,10),showTitleAll:1===parseInt(e.show_title_all,10),list:[]}),this.getMemberList(e)},methods:{showPriceInfo:()=>Object(o.b)(),getMemberList(e){"custom"===e.member_from&&(e.ids=e.sub_entry.map(e=>e.id).join(",")),Object(s.c)({path:"/wscshop/showcase/knowledge/memberlist",data:{source:"custom"===e.member_from?1:0,ids:e.ids?e.ids:"",kdt_id:this.data.kdtId,pageSize:6}}).then(t=>{t&&this.setData({list:this.mergeMember(e,t)})})},mergeMember(e,t){return t.map(t=>{var{buyStatus:r={},contentCount:s=0,cardUserCount:n=0}=t,o=function(t){for(var r=0;r<e.sub_entry.length;r++){var i=e.sub_entry[r];if(i.id===t)return i}return{}}(t.id);return Object(i.a)({},o,t,r,{price:r.price||0,title:t.name||"",isVip:!!r.isVipDiscount,count:s,subCount:n,isFree:1===r.isFree,showPriceInfo:this.showPriceInfo()})})},goToAllMember(){wx.navigateTo({url:"/packages/paidcontent/list/index?type=rights"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/member/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.js';	define("packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UhDm",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UhDm:function(e,t,o){o.r(t);var i=o("GrZP"),a=o("9KEa"),{windowHeight:s}=Object(a.b)(),r=getApp();Component({type:"group-good",behaviors:[i.a],options:{addGlobalClass:!0,pureDataPattern:/^_/},properties:{goodsItem:{type:Object,value:{}},showTitle:{type:Boolean,value:!0},showSubTitle:{type:Boolean,value:!0},showPrice:{type:Boolean,value:!0},imageFillMode:{type:String,value:"aspectFit"},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:20},textWeight:{type:Boolean,value:!0},borderCircle:{type:Boolean,value:!1},showBuyBtn:{type:Boolean,value:!0},buyBtnType:{type:Number,value:1},buttonText:String,layoutItemStyle:String,goodsIndex:Number,active:{type:Boolean,value:!1},showOriginPrice:{type:Boolean,value:!0},infoData:{type:Object,value:{}}},data:{goodsPrice:null,imageInfoClass:"",titleInfoClass:"",inViewport:!0,goodsItemImgStyle:"",exhibitionTag:!1},observers:{active:function(e){e?this.initObserver():this.ob&&this.ob.disconnect()}},attached(){this.initInfo(),this.getShopConfigData()},ready(){this.data.active&&this.initObserver()},methods:{initObserver(){var{_id:e}=this.data.goodsItem;this.ob=this.createIntersectionObserver(),this.ob.relativeToViewport({bottom:-10}).observe(".goods-item-hook-"+e,e=>{this.data.goodsItem.alias?this.ob.disconnect():e.intersectionRatio>0&&this.triggerEvent("load",{idx:this.data.goodsIndex})})},initOver(){this.createIntersectionObserver().relativeToViewport({top:10*s,bottom:10*s}).observe(".goods-item-hook",e=>{var{intersectionRatio:t}=e;if(this.data.goodsItem.alias){var o=t>0;this.setData({inViewport:o})}})},handleUserAuthorizeChange(e){this.triggerEvent("user-authorize-change",e.detail)},initInfo(){this.setData({imageInfoClass:this.computeImageInfoClass(),titleInfoClass:this.computeTitleInfoClass()})},getShopConfigData(){var e=this;r.getShopConfigData().then(function(t){void 0===t&&(t={});var{sold_out_goods_flag:o}=t;e.setData({goodsItemImgStyle:"--soldOutBgColor: "+(o?"":"rgba(0, 0, 0, 0.3)")+" ; --soldOutImageUrl: url("+(o||"https://img01.yzcdn.cn/weapp/wsc/RbrTwN.png")+")"})})},computeImageInfoClass(){var{borderCircle:e=!1}=this.data,t=[];return e&&t.push("goods-item__img-wp--circle"),t},computeTitleInfoClass(){var{textWeight:e=!0}=this.data;return e?"goods-item__title--weight":""},handleGoodsItemClick(){var{goodsItem:{_id:e={}}}=this.data;this.triggerEvent("item-click",e)},handleGoodsBuy(){var{goodsItem:{_id:e={}}}=this.data;this.triggerEvent("buy",e)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/new-tag-list-left/components/goods/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.js';	define("packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9vNM",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"9vNM":function(e,t,i){i.r(t);var a=i("Fcif"),s=i("2wjL"),r=i("rDSc"),o=i("3tyi"),l=i("Ix7h"),d=i("a1Mm"),n=i("taYb"),u=i("x5Yp"),h=i("lCVF"),g=i.n(h),c=i("GFa9"),p=i("u8kV"),m=i("GrZP"),v=i("bFGq"),_=i("gElC"),b=i("vKc2"),f=getApp();function y(){var{_loadItemCheck:e}=this;e||(e=Object(l.a)(e=>{this.genItem(e)},300),this._loadItemCheck=e)}Object(p.c)({type:"tag-group",behaviors:[m.a,_.a],options:{addGlobalClass:!0,pureDataPattern:/^_/},properties:{contentScrollTop:{type:Number,value:0},groupItem:{type:Object,value:{}},goodsListConfig:{type:Object,value:{}},kdtId:Number,offlineId:Number,appId:String,navIndex:Number,infoData:{type:Object,value:{}}},data:{alias:"",isLoading:!1,isEmpty:!1,page:1,list:[],fetchedPages:[],_pureList:[]},ready(){this.initObserver()},methods:{initObserver(){var e=this.createIntersectionObserver();e.relativeToViewport({bottom:100,top:-100}).observe(".group-hook",()=>{e.disconnect(),this.skeletonItem(),this.fetchList(1)})},handleGoodsBuy(e){var t,i,s,{detail:r}=e,o=this.data._pureList[r],{loggerParams:l={}}=o,{slg:d}=o.extra_info||{},n=(null==(t=f.logger)||null==(i=t.options)||null==(s=i.user)?void 0:s.uuid)||"";Object(u.a)(l)||this.ensureAppLogger("click_buy",Object(a.a)({},l,{slg:d||"",uuid:n})),this.triggerEvent("buy",o)},handleUserAuthorizeChange(e){this.triggerEvent("user-authorize-change",e.detail)},handleItemClick(e){var t,i,s,{detail:r}=e,o=this.data._pureList[r],{loggerParams:l={}}=o,{slg:d}=o.extra_info||{},n=(null==(t=f.logger)||null==(i=t.options)||null==(s=i.user)?void 0:s.uuid)||"";Object(u.a)(l)||this.ensureAppLogger("open_goods",Object(a.a)({},l,{slg:d||"",uuid:n}));var{url:h}=o;c.a.navigate({url:h})},handleScroll(e){this.triggerEvent("handleScroll",e.detail)},handleTouchStart(){this.triggerEvent("handleTouchStart")},fetchList(e){var t,i,o;void 0===e&&(e=1);var{kdtId:l,appId:u,offlineId:h,groupItem:{alias:g,number:c},goodsListConfig:{showSubTitle:p}}=this.data;0!=+c?Object(v.a)({page:e,alias:g,json:1,offlineId:h,kdt_id:l,app_id:u,pageSize:6,activityPriceIndependent:1,uuid:(null==f||null==(t=f.logger)||null==(i=t.options)||null==(o=i.user)?void 0:o.uuid)||""}).then(t=>{var i=this.data.list,o=n.a.toSnakeCase(t.list||[]),l=6*(+e-1),u={},h={};o.forEach((e,t)=>{var i=l+t;e._id=i,e.loggerParams={goods_id:e.id,item_id:e.id,item_type:"goods"},e.goodsId=e.id,(e=Object(r.a)(e,["id","url","buy_url","image_id","total_stock","postage","picture","pre_sale_type","height","width"])).url=s.a.add("/pages/goods/detail/index",{alias:e.alias}),e.image_url=Object(d.a)(e.image_url,"!200x0.jpg"),+e.activity_price<+e.price&&!e.origin&&(e.origin=e.price),e.price=(e.activity_price||e.price+"").replace(/\.?0+$/,""),e.is_sold_out=2==+e.sold_status,e.sub_title=p?e.sub_title:"",e.activityInfos=n.a.toCamelCase(e.activity_infos)||[],e=this.computedUmpAmbience(e),this.setSalesmanRebateInfo(e),this.setGuideCommissionInfo(e),u[i]=this.pickItem(e),h["_pureList["+i+"]"]=e}),i=i.map(e=>u[e._id]||e);var c=l+6,m=l+o.length;o.length?6!=o.length&&(i=i.filter(e=>e._id<m||e._id>=c)):i=i.filter(e=>e._id<l),this.setYZData(Object(a.a)({},h,{list:i,isEmpty:0===i.length})),this.triggerEvent("set-height",{alias:g,number:i.length,groupExtraHeight:16*i.filter(e=>e.show_rebate_price||e.show_guide_commission).length})}):this.setYZData({isEmpty:!0})},needCorrectPreList(e,t){var{list:i=[]}=this.data,a=i[t]||{};return!(!e.alias||!a.alias||e.alias===a.alias)},setSalesmanRebateInfo(e){var t=+e.salesman_rebate_price;return t&&(t=parseFloat(t/100).toFixed(2),e.show_rebate_price="预计返"+t+"元"),e},setGuideCommissionInfo(e){var t=Number(e.guide_commission);return t&&(e.show_guide_commission="预计赚"+g()(t)+"元"),e},pickItem:e=>Object(o.a)(e,"_id","title","price","alias","image_url","is_sold_out","sub_title","show_rebate_price","show_guide_commission","origin","tagsList"),skeletonItem(){for(var{groupItem:{number:e}}=this.data,t=[],i=0;i<e;i++)t.push({_id:i,active:!0});this.setYZData({list:t})},loadItem(e){var{detail:{idx:t}}=e;this._loadItemCheck||y.call(this),this._loadItemCheck(t)},genItem(e){var t=Math.floor(e/6)+1,i=this.data.fetchedPages;i.find(e=>+e===t)||(i.push(t),this.setYZData({fetchedPages:i}),this.fetchList(t))},computedTags:e=>(e.tagsList=e.activityInfos.map(t=>{var{type:i,labelThemeType:a,activityAlias:r,activityId:o}=t;return t.theme=a,t.theme===b.l.other&&(t.color=b.m),i===b.e.SECKILL&&r&&(e.url="/packages/goods/seckill/index?alias="+r),i===b.e.HELPCUT&&o&&(e.url=s.a.add("/packages/goods/help-cut/index",{alias:e.alias,activityId:o,type:"helpcut"})),t}),e),computedUmpAmbience(e){var{showUmpAmbience:t=!1}=this.data.goodsListConfig,{activityInfos:i=[]}=e;return i&&i.length?(this.data.infoData&&!this.data.infoData.showTags&&this.setData({"infoData.showTags":!0}),t?(e.tagsList=i.filter(e=>b.i.indexOf(e.type)<0),e.tagsList=this.computedPostageActivity(e.tagsList),e=this.computedPriceActivity(e)):this.computedTags(e)):e},computedPostageActivity(e){var t={},i=[],a=[];return e.map((e,s)=>{if(e.type===b.a.MEET_REDUCTION||e.type===b.a.POSTAGE_FREE){var{postageFreeType:r}=e;if(t[0])return i.push(s),e;0==+r&&(i=[...i,...a]),+r>0&&a.push(s),t[r]?+e.postageFreeThreshold>=t[r].postageFreeThreshold?i.push(s):(i.push(t[r].index),t[r]={postageFreeThreshold:+e.postageFreeThreshold,index:s}):t[r]={postageFreeThreshold:+e.postageFreeThreshold,index:s}}return e}).filter((e,t)=>i.indexOf(t)<0)},computedPriceActivity(e){var{activityInfos:t=[]}=e,i=t.filter(e=>b.i.indexOf(e.type)>-1);if(!i.length)return e;var{originPrice:a,priceLabel:s,activityPrice:r}=i[0];return e.origin=a?parseFloat(+a/100).toFixed(2):e.origin,e.price=r?parseFloat(+r/100).toFixed(2):e.price,e.tagsList.unshift({label:s,theme:"primary"}),e}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/new-tag-list-left/components/group-item/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.js';	define("packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CEw1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CEw1:function(e,t,r){r.r(t);var a=r("u55p");Component({type:"tag-nav",behaviors:[a.a],options:{addGlobalClass:!0},properties:{selectedGroup:{type:String,value:""},navList:{type:Array,value:[]}},methods:{handleScroll(e){this.triggerEvent("handleScroll",e.detail)},handleChange(e){if(e&&e.currentTarget){var{alias:t}=e.currentTarget.dataset;this.triggerEvent("handleChange",{alias:t})}}}})},u55p:function(e,t,r){var a=r("6i0Q");t.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){a.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/new-tag-list-left/components/nav/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/new-tag-list-left/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/new-tag-list-left/index.js';	define("packages/async-usecenter/components/showcase/new-tag-list-left/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yGBE",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{yGBE:function(a,e,t){t.r(e);var i=t("Ix7h"),s=t("taYb"),o=t("lZq6"),l=t("GXW/"),h=t("S1Ow"),r=t("gElC");function n(){var{scrollCheckLoadFunc:a}=this;a||(a=Object(i.a)(a=>{this.focusTabOnScroll(a)},300),this.scrollCheckLoadFunc=a)}Component({behaviors:[o.a,l.a,r.a],options:{addGlobalClass:!0},data:{tags:[],goodsListConfig:{},selectedGroup:"",selectedTag:"",contentScrollTop:0,aliasHeightMap:{},canScrollView:!0,infoData:{},extraHeightMap:{}},attached(){this.initComponent()},methods:{onPullDownRefresh(){this.isComponentHide||(this.canPullDownRefresh?this.setData({selectedGroup:"",selectedTag:"",tags:[]},()=>{this.initComponent()}):this.canPullDownRefresh=!0)},initComponent(){var{componentData:a}=this.data,e=s.a.toCamelCase(a),{tags:t=[],goodsListConfig:i}=e,o=this.computeInfoData(i),{showTitle:l,showSubTitle:r,showPrice:n,showOriginPrice:c,showBuyButton:g,buyButtonType:u,imageFillStyle:d,pageMargin:p,goodsMargin:m,borderRadiusType:b,buttonText:C,textStyleType:v,showUmpAmbience:w}=i,T={showTitle:l,showSubTitle:r,showPrice:n,showOriginPrice:c,showBuyBtn:g,buyBtnType:u,buttonText:C,showUmpAmbience:w,pageMargin:+p,goodsMargin:+m/2,textWeight:2==+v,borderCircle:2==+b,imageFillMode:1==+d?"aspectFill":"aspectFit",layoutItemStyle:"padding: "+ +m/2+"px "+ +p+"px;"},y=0,f=+m+h.b,H={};t.forEach(a=>{H[a.alias]=[y];var e=(a.number>0?f*a.number:h.a)+h.c;y+=e,H[a.alias].push(y),a.height=e}),this.aliasHeightMap=H,this.itemHeight=f,this.setData({tags:t,selectedGroup:t[0].alias,goodsListConfig:T,infoData:o})},setItemHeight(a){var{alias:e,number:t,groupExtraHeight:i}=a.detail,{tags:s,extraHeightMap:o}=this.data,{aliasHeightMap:l,itemHeight:r}=this,n=0;o[e]=i,s.forEach(a=>{a.alias===e&&(a.number=t),l[a.alias]=[n];var i=(a.number>0?r*a.number+(o[a.alias]||0):h.a)+h.c;n+=i,l[a.alias].push(n),a.height=i}),this.aliasHeightMap=l,this.setData({tags:s,extraHeightMap:o})},handleNavChange(a){var{detail:{alias:e}}=a;this.navChange=!0,this.setData({selectedGroup:e,selectedTag:e,contentScrollTop:this.aliasHeightMap[e][0]})},handleGroupScroll(a){var{scrollCheckLoadFunc:e}=this;e?e(a):n.call(this)},focusTabOnScroll(a){var{detail:{scrollTop:e}}=a,t="";Object.keys(this.aliasHeightMap).forEach(a=>{var[i,s]=this.aliasHeightMap[a];e>=i&&e<s&&(t=a)}),this.navChange?this.navChange=!1:this.data.selectedGroup!==t&&this.setData({selectedGroup:t})},handleUserAuthorizeChange(a){this.setData({canScrollView:!a.detail})},handleGoodsBuy(a){var{alias:e=""}=a.detail||{};e&&this.triggerEvent("buy",a.detail)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/new-tag-list-left/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Mb23",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Mb23:function(e,r,s){s.r(r);var t=s("u8kV"),i=s("RY8z");Object(t.c)({properties:{bottomText:{type:String,value:"查看更多"}},methods:{linkToMore(){i.a.switchTab({url:"/packages/shop/shopnote/list/index"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-bottom/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bNMq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bNMq:function(e,a,t){t.r(a);var o=t("u8kV"),r=t("a1Mm"),s=t("RY8z"),i=t("zMoS");Object(o.c)({properties:{itemData:{type:Object,value:{}},infoData:{type:Object,value:{}},list:{type:Array,value:[]},isSwipeLayout:{type:Boolean,value:!1},needLoadMore:{type:Boolean,value:!1}},addGlobalClass:!0,methods:{fullImage:e=>Object(r.a)(e),linkToMore(){s.a.switchTab({url:"/packages/shop/shopnote/list/index"})},noteClick(e){var a=Object(i.a)(e,"currentTarget.dataset.item.noteAlias",""),t=Object(i.a)(e,"currentTarget.dataset.item.noteType","");s.a.navigate({url:"mp_article"===t?"/packages/shop/shopnote/mparticle/detail/index?noteAlias="+a:"/packages/shop/shopnote/detail/index?noteAlias="+a})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-layout/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("f6IF",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{f6IF:function(e,r,s){s.r(r);var t=s("u8kV"),o=s("RY8z");Object(t.c)({properties:{pageTitle:{type:String,value:""},showEnterShop:{type:Boolean,value:!0}},methods:{linkToMore(){o.a.switchTab({url:"/packages/shop/shopnote/list/index"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-common-top/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DeeO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{DeeO:function(e,t,a){a.r(t);var r=a("u8kV"),i=a("RY8z"),s=a("zMoS");Object(r.c)({properties:{infoData:{type:Object,value:{}},list:{type:Array,value:[]}},methods:{noteClick(e){var t=Object(s.a)(e,"currentTarget.dataset.item.noteAlias",""),a=Object(s.a)(e,"currentTarget.dataset.item.noteType","");i.a.navigate({url:"mp_article"===a?"/packages/shop/shopnote/mparticle/detail/index?noteAlias="+t:"/packages/shop/shopnote/detail/index?noteAlias="+t})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-detail-list/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8w2m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8w2m":function(e,t,a){a.r(t);var r=a("u8kV"),i=a("RY8z"),s=a("zMoS");Object(r.c)({properties:{infoData:{type:Object,value:{}},list:{type:Array,value:[]}},methods:{noteClick(e){var t=Object(s.a)(e,"currentTarget.dataset.item.noteAlias",""),a=Object(s.a)(e,"currentTarget.dataset.item.noteType","");i.a.navigate({url:"mp_article"===a?"/packages/shop/shopnote/mparticle/detail/index?noteAlias="+t:"/packages/shop/shopnote/detail/index?noteAlias="+t})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-list-hybrid/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Po7y",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Po7y:function(e,r,s){s.r(r);var o=s("u8kV"),i=s("RY8z");Object(o.c)({properties:{},methods:{linkToMore(){i.a.switchTab({url:"/packages/shop/shopnote/list/index"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-morebutton/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.js';	define("packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SR7e",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{SR7e:function(e,t,a){a.r(t);var s=a("u8kV");Object(s.c)({properties:{itemData:{type:Object,value:{}},infoData:{type:Object,value:{}},theme:{type:String,value:""},layout:{type:String,value:""}},data:{layoutClass:""},observers:{layout(){var{layout:e=""}=this.properties,{showBrowseCount:t,showThumbsUpCount:a}=this.data.infoData,s="";"left"!==e||t?"right"!==e||a||(s="right"):s="left",this.setYZData({layoutClass:s})}},externalClasses:["wrapper-class"]})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/components/shopnote-thumb-view/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/note-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/note-card/index.js';	define("packages/async-usecenter/components/showcase/note-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tDUk",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{pIjP:function(t,e,a){e.a={formatTime:function(t){if("number"!=typeof t||isNaN(t))return"这里显示时间";var e=new Date(t),a=new Date().getTime()-e.getTime();return a<0?"":a<=6e4?"刚刚":a<354e4?Math.floor(a/6e4)+"分钟前":a<864e5?Math.floor(a/36e5)+"小时前":e.getMonth()+1+"月"+e.getDate()+"日"}}},tDUk:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("u8kV"),r=a("RY8z"),o=a("2wjL"),n=a("jA1y"),h=a("pIjP"),l=a("a1Mm"),c=a("lZq6"),p=a("GXW/"),d=a("9xLq");Object(s.c)({behaviors:[c.a,p.a],data:{list:[],clickThumbFlag:!0,infoData:{},hybridList:[],waterfallList:[],loading:!1,needLoadMore:!1,page:1,isSwipeLayout:!1},attached(){var{componentData:t={}}=this.data,{textStyle:e=1,sourceFrom:a=0,size:s=3,listType:r=0,showMore:o=0}=t,{titlePosition:n=1}=t,h=r===d.b.SWIPE;r!==d.b.BIG&&(n=1),r===d.b.HYBIRD&&(n=0),r===d.b.WATERFALL&&(n=3),this.setYZData({infoData:Object(i.a)({textStyle:e,sourceFrom:a,size:s,listType:r,showMore:o},t,{titlePosition:n}),isSwipeLayout:h}),this.refreshList()},methods:{refreshList(){var{componentData:t={},kdtId:e,page:a=1}=this.data,{shopNoteIds:i=[],sourceFrom:s=0,size:r=3}=t,o=d.a,h=(a-1)*o,l=h+o,c=0===s?i:this.genArrayFilledWith("",r);if(!c||Array.isArray(c)&&c.length<=0||Array.isArray(c)&&c.slice(h,l).length<=0)this.setYZData({loading:!1,needLoadMore:!1});else{this.setYZData({loading:!0});var p=c.slice(h,l);0===s?Object(n.c)({origin:"h5",path:"/wscshop/shopnote/listByIds.json",query:{shopNoteIds:p.join(","),kdtId:e}}).then(t=>{if(this.setYZData({loading:!1}),Array.isArray(t)){var e=this.data.list.length,i=t.map((t,a)=>this.format.bind(this)(t,e+a)),{listType:s}=this.data.infoData;s===d.b.HYBIRD&&(i=this.getHybridList(i)),i=1===a?i:this.data.list.concat(i);var r=this.splitArrayByRow(i,2),n=a*o,h=a*o+o;this.setYZData({list:i,waterfallList:r,page:a+1,needLoadMore:c.slice(n,h).length>0})}}).catch(t=>{throw this.setYZData({loading:!1}),t}):1===s&&Object(n.c)({origin:"h5",path:"/wscshop/shopnote/list.json",query:{pageSize:o,kdtId:this.data.kdtId,page:a,querySource:0,stickStatus:0,noteStatus:"published",noteTypes:JSON.stringify(["up_new","shop_keeper","shop_circle","single_prod_intro"])}}).then(t=>{this.setYZData({loading:!1});var e=t.data||[],i=this.data.list.length;e=e.map((t,e)=>this.format.bind(this)(t,i+e));var{listType:s}=this.data.infoData;s===d.b.HYBIRD&&(e=this.getHybridList(e)),e=(1===a?e:this.data.list.concat(e)).slice(0,r);var n=this.splitArrayByRow(e,2);this.setYZData({list:e,waterfallList:n});var h=a*o,l=a*o+o;this.setYZData({page:a+1,needLoadMore:c.slice(h,l).length>0})}).catch(t=>{throw this.setYZData({loading:!1}),t})}},splitArrayByRow(t,e){void 0===e&&(e=2);for(var a=[],i=0;i<t.length;i+=e)for(var s=0;s<e;s++)a[s]||(a[s]=[]),t[i+s]&&a[s].push(t[i+s]);return a},format(t,e){return t.index=e,t.publishTime=h.a.formatTime(1e3*t.publishTime),t.title=this.mapTitle(t),t.type=this.mapType(t),t.browseCount=this.getNum(t.browseCount),t.thumbsUpCount=this.getNum(t.thumbsUpCount),t.imgList=this.computedUrl(t),t.label=this.computedLabel(t),t},getHybridList(t){for(var e=[],a=t.length,i=a%3==0?a/3:Math.floor(a/3+1),s=0;s<i;s++){var r=t.slice(3*s,3*s+3);e.push(r)}return e},getNum:t=>t<1e4?t:(t/1e4).toFixed(1)+"万",genArrayFilledWith(t,e){var a=[];return a.length=e,a.fill(t),a},computedUrl:t=>t.coverPhotos&&t.coverPhotos.length?[Object(l.a)(t.coverPhotos[0],"!730x0.jpg")]:""!==t.headPhoto?[Object(l.a)(t.headPhoto,"!730x0.jpg")]:t.noteItemsBriefInfo&&t.noteItemsBriefInfo.length?[Object(l.a)(t.noteItemsBriefInfo[0].imageUrl,"!730x0.jpg")]:[],computedLabel(t){switch(t.templateId){case 1:return"上新";case 2:return"掌柜说";case 3:return"单品介绍";case 4:return"种草清单";case 6:return"公众号文章";default:return"";}},linkToMore(){this.ensureAppLogger("click_content",{banner_id:this.getBannerId()}),r.a.switchTab({url:"/packages/shop/shopnote/list/index"})},itemClick(t){var{index:e}=t.currentTarget.dataset,a=this.data.list[e].noteAlias,i=this.getBannerId(e+1),s=get(t,"currentTarget.dataset.item.noteType",""),r=o.a.add("mp_article"===s?"/packages/shop/shopnote/mparticle/detail/index":"/packages/shop/shopnote/detail/index",{noteAlias:a,banner_id:i});wx.navigateTo({url:r})},mapType(t){switch(t.noteType){case"up_new":return"#上新";case"shop_keeper":return"#掌柜说";case"single_prod_intro":return"#单品介绍";case"shop_circle":return"#店铺圈";case"mp_article":return"#公众号文章";default:return"";}},mapTitle(t){switch(t.noteType){case"up_new":case"shop_keeper":case"single_prod_intro":case"mp_article":case"shop_circle":return t.title;default:return"";}}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/note-card/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/notice/index.js';	define("packages/async-usecenter/components/showcase/notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JJeJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{JJeJ:function(a,e,t){t.r(e);var r=t("lZq6"),s=t("taYb");Component({behaviors:[r.a],data:{curData:{}},attached(){this.setData({curData:s.a.toCamelCase(this.data.componentData)})}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/notice/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/official-account/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/official-account/index.js';	define("packages/async-usecenter/components/showcase/official-account/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("mVko",{mVko:function(a,t){Component({data:{canIUse:wx.canIUse("official-account")},attached(){var{scene:a}=wx.getLaunchOptionsSync();this.setData({canIUse:[1011,1047,1089,1038].some(t=>t===+a)})},methods:{loadError(a){this.setData({canIUse:!1}),this.triggerEvent("loadError",a)}}})}}); 
 			}); 	require("packages/async-usecenter/components/showcase/official-account/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/offline-shop-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/offline-shop-info/index.js';	define("packages/async-usecenter/components/showcase/offline-shop-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Jnj0",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{CUfo:function(e,t,a){a.d(t,"g",function(){return u}),a.d(t,"d",function(){return m}),a.d(t,"a",function(){return d}),a.d(t,"b",function(){return g}),a.d(t,"f",function(){return o}),a.d(t,"c",function(){return l}),a.d(t,"e",function(){return c});var r=a("MqXn");function n(){var e=getCurrentPages()||[];return e.length?e[e.length-1].route:""}var s={"packages/order":new r.a({key:"XBXBZ-FU6EF-S6ZJZ-JI7ZL-OXMP5-T2F73"}),__default:new r.a({key:"DE4BZ-X6DCP-WUNDV-L4DDA-6NWA7-3CBSO"})};function i(){var e=getCurrentPages()||[],t=(e[e.length-1]||{}).route||"",a=Object.keys(s).find(e=>t.indexOf(e)>-1);return s[a]||s.__default}function o(e){return new Promise((t,a)=>{e.success=t,e.fail=e=>{a(e),getApp().logger.requestError({message:"search-address-error",detail:e})};var r,s,o=i();r=o.key,(s=getApp())&&s.logger.log({et:"custom",ei:"get_suggestion",en:"关键词输入提示",params:{route:n(),key:r},si:s.getKdtId()}),o.getSuggestion(e)})}function l(e){return new Promise((t,a)=>{e.success=t,e.fail=a,i().geocoder(e)})}function c(e){return new Promise((t,a)=>{e.success=t,e.fail=a;var r,s,o=i();r=o.key,(s=getApp())&&s.logger.log({et:"custom",ei:"reverse_geocoder",en:"逆地址解析",params:{route:n(),key:r},si:s.getKdtId()}),o.reverseGeocoder(e)})}function u(e,t,a){wx.getLocation({type:"gcj02",success:t=>{var{latitude:a,longitude:r}=t,{lng:n,lat:s}=g(r,a);e({lng:n,lat:s},{latitude:a,longitude:r})},fail:a?a(e,t):t})}function g(e,t){var a=3e3*Math.PI/180,r=e,n=t,s=Math.sqrt(r*r+n*n)+2e-5*Math.sin(n*a),i=Math.atan2(n,r)+3e-6*Math.cos(r*a);return{lng:e=s*Math.cos(i)+.0065,lat:t=s*Math.sin(i)+.006}}function d(e,t){var a=3e3*Math.PI/180,r=e-.0065,n=t-.006,s=Math.sqrt(r*r+n*n)-2e-5*Math.sin(n*a),i=Math.atan2(n,r)-3e-6*Math.cos(r*a);return{lng:e=s*Math.cos(i),lat:t=s*Math.sin(i)}}function m(e){return e?e=(e=+e||0)>1e4?"> 10km":e>1e3?(e/1e3).toFixed(2)+"km":e<100?"< 100m":e.toFixed(2)+"m":0}},Jnj0:function(e,t,a){a.r(t);var r=a("Fcif"),n=a("u8kV"),s=a("svh/"),i=a("a1Mm"),o=a("QJPN"),l=a("lZq6"),c=a("GXW/"),u=a("Gr6b"),g=a("YehF"),d={0:"left",1:"center",2:"right"};function m(e){return(e=e||[]).map(e=>Object(i.a)(e,"!730x0.jpg"))}Object(n.b)({behaviors:[l.a,c.a],mapData:Object(r.a)({},Object(s.h)("/",{logoUrl(e){var{logo_url:t}=this.data.componentData||{};return Object(i.a)(e.shop.logo||t,"!125x125.jpg")}})),properties:{offlineId:{type:Number,value:0,observer:"getOfflineShopInfo"}},data:{logoStyleClass:"left",itemData:{},isAttached:!1},attached(){var{componentData:e={}}=this.data,t=(e=>{var t=e.store||{};return{images:m(Array.isArray(t.images)?t.images:[t.images]),logoStyle:e.logo_style,name:t.name,id:t.id,tel:"",address:t.address,time:t.time,lat:"",lng:""}})(e);this.setData({logoStyleClass:d[+t.logoStyle],itemData:t,isAttached:!0}),this.getOfflineShopInfo()},methods:{getOfflineShopInfo(e){var{componentData:t,kdtId:a,itemData:r,isAttached:n}=this.data,s=e||(t.store||{}).id;if(n){var i=getApp(),{shopMetaInfo:o={}}=i.getShopInfoSync();Object(g.b)(o)?Object(u.a)({id:s}).then(e=>{var t,{configs:a,address:n,shopName:s,customerServiceAreaCode:i,customerServicePhoneNumber:o,summary:l,lat:c,lng:u}=e,g=null==a||null==(t=a.physical_store_photo)?void 0:t.split(";");r.images=m(g),r.address=n,r.name=s,r.tel=i?i+"-"+o:o,r.time=l,r.lat=c,r.lng=u,this.setYZData({itemData:r})}):Object(u.b)({id:s,kdtId:a}).then(e=>{var{address:t,name:a,phone:n,images:s,businessTimeSettingString:i}=e||{},{areaCode:o,localNumber:l}=n||{},{province:c,city:u,district:g,address:d,lat:h,lng:f}=t||{};r.name=a,r.images=m(s),r.tel=o?o+"-"+l:l,r.address=c+u+g+d,r.time=i,r.lat=h,r.lng=f,this.setYZData({itemData:r})})}},callShop(){var e={et:"click",ei:"click_phone",en:"线下门店拨打电话",params:{banner_id:this.getBannerId()}};this.ensureAppLogger("logger",e);var{tel:t}=this.data.itemData;t&&wx.makePhoneCall({phoneNumber:t})},previewImage(e){var{images:t}=this.data.itemData,{current:a}=e.currentTarget.dataset;wx.previewImage({current:t[a],urls:t})},handleOpenLocation(){var{lat:e,lng:t,name:a,address:r}=this.data.itemData;if(e&&t){var n={et:"click",ei:"open_location",en:"打开位置",params:{banner_id:this.getBannerId()}};this.ensureAppLogger("logger",n);var s=Object(o.a)(t,e);wx.openLocation({latitude:s.lat,longitude:s.lng,name:a,address:r})}}}})},MqXn:function(e,t,a){var r=a("hY7o");t.a=r.a}})); 
 			}); 	require("packages/async-usecenter/components/showcase/offline-shop-info/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/oriented-poster/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/oriented-poster/index.js';	define("packages/async-usecenter/components/showcase/oriented-poster/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("duNN",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{duNN:function(e,t,a){a.r(t);var i=a("Fcif"),r=a("a1Mm"),s=a("taYb"),g=a("lZq6"),d=a("GXW/"),n=a("/pT6");Component({behaviors:[g.a,d.a],data:{images:[],swipeHeight:0},attached(){var e=this,{kdtId:t="",buyerId:a=""}=this.data;a&&n.a.getPosters({kdtId:t,buyerId:a}).then(function(t){void 0===t&&(t=[]),t.length&&e.setPosters(s.a.toCamelCase(t))})},methods:{setPosters(e){if(void 0===e&&(e=[]),e.length){e.forEach(e=>{e.imageUrl=Object(r.a)(e.imageUrl,"!730x0.jpg")});var t=e[0].imageHeight,a=e[0].imageWidth,i=Math.ceil(t/a*750);this.setData({images:e,swipeHeight:i}),this.sendViewLogger(0)}},getImage:(e,t)=>(void 0===e&&(e=[]),e[t]||{}),sendViewLogger(e,t){var a,r=this.getImage(this.data.images,e),{teamId:s="",planType:g="",planId:d="",linkUrl:n=""}=r;a="click"===t?{et:"click",ei:"click_poster",en:"点击海报"}:{et:"view",ei:"view_poster",en:"海报曝光"},this.ensureAppLogger("logger",Object(i.a)({},a,{params:Object(i.a)({index:e+1,teamId:s,planType:g,planId:d,poster_url:n,banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},handleChange(e){var{detail:{current:t}}=e;this.sendViewLogger(t)},handleClick(e){var{currentTarget:t}=e,a=t.dataset.index,i=this.getImage(this.data.images,a),{detail:r={}}=i,{linkType:s}=r;s&&(this.triggerEvent("jumpToLink",r),this.sendViewLogger(a,"click"))}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/oriented-poster/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js';	define("packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("f2/x",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Qwxn:function(t,e,i){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},RLHe:function(t,e,i){var r=i("Fcif"),a=i("x5Yp"),s=i("GrZP"),o=i("Qwxn"),u=i("Xq7Z"),n=getApp();e.a=Behavior({behaviors:[o.a,s.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{buttonSize:""},attached(){this.initPriceInfo(),this.setData({buttonSize:this.computeBuyButtonSize()})},methods:{formatPrice(t){var{oldPrice:e,priceIsOriginStyle:i}=void 0===t?{}:t;return i||+e<1e4?e:(""+Math.round(+e/100)/100).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1")},computeShowBuyButton(){var{infoData:{showBuyButton:t=!1}={},isPaidContent:e=!1}=this.data;return t&&!e},isOriginPriceStyle(){var{layout:t=u.g.BIG,goodsIndex:e,goodsInfo:i={}}=this.data;if(!i.price)return!0;var r=""+i.price,{infoData:a={}}=this.data,s=this.computeShowBuyButton(),o=[1,2,5,6].indexOf(a.buyButtonType)>-1,n=r.replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1").length,h=(!s||o)&&n<10;return-1!==[u.g.BIG,u.g.LIST].indexOf(t)||u.g.HYBRID===t&&e%3==0||u.g.HYBRID===t&&-1!==[1,2].indexOf(e%3)&&h||u.g.SMALL===t&&h},computeSalePrice(){var{goodsInfo:t={}}=this.data;if(!t.price)return 0;var e=this.isOriginPriceStyle(),i=(""+t.price).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1");return this.formatPrice({oldPrice:i,priceIsOriginStyle:e})},computeContainerClass(){var t=this.computeBuyButtonSize(),{layout:e,infoData:i={}}=this.data,{showPrice:r,showBuyButton:a,textAlignType:s}=i,o=["has-price-"+ +r,"has-btn-"+ +a,"size--"+t,""+u.h[e]];return e!==u.g.LIST&&o.push(s),o},computeBuyButtonSize(){var{layout:t}=this.data;return t===u.g.THREE||t===u.g.SWIPE?u.a.SMALL:u.a.BIG},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===u.g.SMALL&&e===u.k.PROMOTION},handleGoodsBuyClick(){var t,e,i,{goodsInfo:s}=this.data,{loggerParams:o={},extraInfo:u={}}=s,h=(null==(t=n.logger)||null==(e=t.options)||null==(i=e.user)?void 0:i.uuid)||"";if(!Object(a.a)(o)){var d=u.slg||"0";this.ensureAppLogger("click_buy",Object(r.a)({},o,{slg:d,uuid:h}))}this.triggerEvent("buy",s)}}})},"f2/x":function(t,e,i){i.r(e);var r=i("RLHe"),a={0:4,1:3,2:8},s={0:"购买",1:"立即购买",2:"立即购买"};Component({behaviors:[r.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{yuan:0,cent:"00",skuContent:""},attached(){this.initData()},methods:{initData(){var{infoData:{buyBtnType:t}}=this.data;this.setData({buttonType:a[t],buttonText:s[t],showSkuAfterPrice:this.getShowSkuAfterPrice()})},initPriceInfo(){var{skus:t=[]}=this.data.goodsInfo,e="",i=["0","00"],r="00",a="";t&&t.length>0&&(e=t.reduce((t,e)=>+t.price<+e.price?t:e)),e&&(i=(""+(+e.price||0)/100).split("."),a=e.description||"",0===this.data.layout&&(a="（ "+a+" ）"));var s=i[0];i[1]&&(1===i[1].length&&(r=i[1]+"0"),r=i[1]),this.setData({yuan:s,cent:r,skuContent:a})},getShowSkuAfterPrice(){return"small"!==this.data.buttonSize||3===this.data.layout&&!this.infoData.showTitle},calcSkuWidth(){if(this.$refs.infoWrap){var t=this.$refs.infoWrap.offsetWidth,e=this.$refs.price.offsetWidth,i=this.$refs.buyBtn?this.$refs.buyBtn.offsetWidth:0;if("big"===this.type){var r=t-e-i-40,a=this.$refs.sku.offsetWidth;this.skuWidth=Math.min(a,r)}else"list"===this.type?this.skuWidth=t-i-10:"small"===this.type&&(!this.showTitle&&this.showBuyBtn?this.skuWidth=t-i-30:this.showBuyBtn||this.showTitle?this.skuWidth=t-20:this.skuWidth=t-e-25)}},handleGoodsBuyClick(){var{goodsInfo:t}=this.data;this.triggerEvent("buy",t)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js';	define("packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("rZj8",{rZj8:function(r,n){Component({})}}); 
 			}); 	require("packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/period-buy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/period-buy/index.js';	define("packages/async-usecenter/components/showcase/period-buy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UP/f",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"UP/f":function(t,o,e){e.r(o);var a=e("Fcif"),i=e("l3jX"),s=e.n(i),d=e("lZq6"),r=e("GXW/"),n=e("HTrZ"),u=e("8B9M"),g=e("GFa9"),c=e("2wjL"),{new2captain:l}=s.a,h=Object(u.a)(),m={0:0,1:1,2:3};Component({behaviors:[d.a,r.a],properties:{list:{type:Array,value:[],observer(t){this.computedPeriodBuyData({list:t,count:0})}}},data:()=>({isLoaded:!1,periodbuyInfo:{},infoData:{},goodsList:[]}),attached(){this.initData()},methods:{initData(){var{componentData:t}=this.data,{goods_num:o,activity_ids:e,goods_source:a,order_rule:i,hide_goods_end:s,show_title:d,show_buy_btn:r,buy_btn_type:u,is_async:g,show_desc:c}=t;this.setData({infoData:{showTitle:1==+d,showBuyBtn:1==+r,buyBtnType:+u,showPrice:!0,showSubTitle:1==+c}}),g||(e&&e.length||0==+a)&&Object(n.a)({kdtId:h.getKdtId(),goodsNum:o,activityIds:e.join(","),goodsSource:a,orderRule:i,hideSoldOutGoods:s||1}).then(t=>{this.computedPeriodBuyData(t)}).catch(()=>{this.computedPeriodBuyData({list:[]})})},computedPeriodBuyData(t){var{list:o}=t,{componentData:e}=this.data,{size:i,goods_num:s,goods:d}=this.data.componentData,r=0===s?8:Math.min(s,8),n=l(Object(a.a)({},e,{goods:o.length>0?o:d}));n.goodsList=n.goodsList.map((t,o)=>{t.goodsInfo;var e=this.getBannerId(o+1);return t.goodsInfo&&(t.goodsInfo.loggerParams=Object(a.a)({goods_id:t.id,banner_id:e,item_type:"goods",item_id:t.id+"",component:"period_buy"},this.getComponentLoggerExtraParams())),Object(a.a)({},t.goodsInfo,{imageUrl:t.goodsInfo&&t.goodsInfo.attachmentUrl||"",title:t.title,skus:t.skus,subTitle:t.description})}),n.layout=m[i],n.imageRatio=0===n.layout?0:1,this.setData({isLoaded:!0,periodbuyData:n,isShowViewMore:n.isShowViewMore&&t.count>r})},handleGoodsBuyClick(t){var{detail:{alias:o="",loggerParams:{banner_id:e=""}}}=t,i=c.a.add("/pages/goods/detail/index",Object(a.a)({alias:o,banner_id:e},this.getComponentLoggerExtraParams()));g.a.navigate({url:i})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/period-buy/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/points-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/points-goods/index.js';	define("packages/async-usecenter/components/showcase/points-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5IlD",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5IlD":function(t,o,s){s.r(o);var e=s("Fcif"),a=s("nbTx"),i=s("2wjL"),d=s("umDW"),r=s("8B9M"),n=s("taYb"),g=s("GXW/"),l=s("lZq6"),p=s("GFa9"),u=s("cLHq"),c=s("pbLA"),h=Object(r.a)(),{list2captain:m}=a.a;Component({behaviors:[l.a,g.a],data:{moreUrl:"",config:{},goodsList:[],GOOS_SOURCE:{AUTO:"0",MANUAL:"1"}},attached(){this.initPage()},methods:{initPage(){var{componentData:t,GOOS_SOURCE:o}=this.data,s=n.a.toCamelCase(t),{goodsSource:e={},goodsNum:a,orderRule:i,goodsIds:d}=s;e===o.AUTO?u.a.getList({kdtId:this.data.kdtId,pageSize:a,sortRuleCode:i}).then(t=>{t&&this.setData({config:s,goodsList:this.getGoodsList(t.items)})}):u.a.getListById({kdtId:this.data.kdtId,ids:d.join(",")}).then(t=>{t&&this.setData({config:s,goodsList:this.getGoodsList(t)})})},getGoodsList(t){if(!t||!t.length)return[];var o=n.a.toCamelCase(m(t)),s=[];return o.forEach((t,o)=>{var a=this.getBannerId(o+1);t.url=i.a.add(this.getUrl(t),Object(e.a)({banner_id:a},this.getComponentLoggerExtraParams())),t.loggerParams=Object(e.a)({index:o+1,goods_id:t.id+"",banner_id:a,component:"points_goods",item_type:"points_goods"},this.getComponentLoggerExtraParams()),s.push(t.loggerParams)}),this.ensureAppLogger("view",s),o},handleBuyBtnClick(t){var{detail:o}=t,{isInWhitelist:s=!1,url:e="",pointsGoodsId:a=0}=o;this.isCoupon(o)&&s?Object(d.a)("/wscump/pointstore/goodsdetails",{query:{kdt_id:h.getKdtId()||0,offline_id:h.getOfflineId()||0,goods_id:a}}):e&&wx.navigateTo({url:e})},isNormalGoods:t=>+t.goodsType===c.a.normal,isCoupon:t=>+t.goodsType===c.a.coupon,isCard:t=>+t.goodsType===c.a.card,getUrl(t){var o;return this.isNormalGoods(t)?o="/packages/goods/points/index?alias="+t.alias+"&pay_way=integral":this.isCoupon(t)?o="/packages/ump/integral-store/coupon/index?id="+t.goodsId+"&alias="+t.idAlias+"&type="+t.groupType:this.isCard(t)&&(o="/packages/pointstore/goods-details/index?kdt_id="+this.data.kdtId+"&goods_id="+t.pointsGoodsId),o},handleViewAllClick(){p.a.navigate({url:"/packages/ump/integral-store/index"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/points-goods/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/rich-text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/rich-text/index.js';	define("packages/async-usecenter/components/showcase/rich-text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2r8U",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2r8U":function(e,t,a){a.r(t);var s=a("Fcif"),r=a("lZq6"),n=a("AxDv"),i=a("KLQK"),c=[];function o(e,t){var a=Array.isArray(t)?t:[t||""];return a.push(e),a.join(" ")}function v(e){var t=n.a[e.tag]||e.tag;return Object(s.a)({},e,{tag:t,nodes:(e.nodes||[]).map(v)})}Component({behaviors:[r.a],properties:{componentData:{type:Object,value:{},observer(e){e&&this.htmlHandler(e.content)}}},data:{nodes:[],showCanvas:!1},methods:{htmlHandler(e){var t=[],a=e.replace(/<a class="video-link".*?\/a>/g,"").replace(/(<svg .*?\/svg>)/g,e=>"<svg src=\""+encodeURI(e)+"\"></svg>").replace(/<(canvas|audio|iframe) .*?\/\1>/g,""),r=(Object(i.a)(a,this.data.canvasId).nodes||[]).map(v).map(e=>function e(t,a){var{attr:r={},index:i}=t;if("element"===t.node){if("svg"===t.tag){var{src:c,style:v,svgItem:d}=function(e){var t="",a="";t=e.indexOf("http://www.w3.org")<0?e.replace(/<svg(.*?)>/,(e,t)=>"<svg xmlns=\"http://www.w3.org/2000/svg\" "+t+">"):e.replace(/\s+.*?http:\/\/www\.w3\.org.*?\s+/," xmlns=\"http://www.w3.org/2000/svg\" ");t=t.replace(/<svg(.*?)\s+style=('|")(.*?)\2/g,(e,t,s,r)=>(a=r,"<svg "+t+" "));var s="data:image/svg+xml;utf8,"+encodeURI(t),r={};t.replace(/<svg(.*?)\s+viewbox=('|")(.*?)\2/g,(e,t,a,n)=>{var[,,i,c]=n.split(" ");r={src:s,width:i,height:c}});var n=r.width&&"number"==typeof+r&&r.height&&"number"==typeof+r.height;return{src:n?"":s,svgItem:n?r:null,style:a}}(decodeURI(r.src));return Array.isArray(a)&&a.push(Object(s.a)({},d,{index:i})),{type:"node",name:"img",attrs:Object(s.a)({},r,{src:c,style:v})}}return{type:"node",name:t.tag,attrs:Object(s.a)({},r,{class:o(t.tag,r.class),style:(h=t.tag,g=t.styleStr||"",(n.b[h]||"")+(g||""))}),children:(t.nodes||[]).map(t=>e(t,a))}}if("text"===t.node)return{type:"text",text:t.text};var h,g;return{}}(e,t));this.setData({nodes:r,showCanvas:!!t.length},()=>{t.length&&this.drawSvgImages(t)})},drawSvgImages(e){e.reduce((e,t)=>e.then(this.svgDrawerPromise.bind(this,t)),Promise.resolve()).then(()=>{this.setSvgImages(()=>{this.setData({showCanvas:!1})})}).catch(e=>{})},svgDrawerPromise(e){var{width:t,height:a,src:s}=e;return new Promise((r,n)=>{var i=wx.createCanvasContext(this.data.canvasId,this);i.drawImage(s,0,0,t,a),i.draw(!1,()=>{wx.canvasToTempFilePath({x:0,y:0,width:t,height:a,canvasId:this.data.canvasId,success:t=>{c.push({src:t.tempFilePath,index:e.index}),r()},fail:n},this)})})},setSvgImages(e){var t=this.data.nodes;c.forEach(e=>{var{index:a,src:s}=e,r=a.split(".").reduce((e,t)=>"object"==typeof e&&Array.isArray(e.children)?e.children[t]:e[t],t);"object"==typeof r&&"object"==typeof r.attrs&&(r.attrs.src=s)}),this.setData({nodes:t},e)},canvasErrorCallback(e){}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/rich-text/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/search/index.js';	define("packages/async-usecenter/components/showcase/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("p0d3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{j02o:function(e,t,a){a.d(t,"a",function(){return h});var o=a("hHpg"),r=a("YeA1"),s=getApp();function h(){wx.scanCode({onlyFromCamera:!0,scanType:"barCode",success:e=>{var t,{result:a}=e;(t={barcode:a},s.request({path:"/wsctrade/scancodebuy/goodsquery/list-by-barcode.json",query:t}).catch(e=>{var{msg:t}=e;Object(o.a)(t)})).then(function(e){void 0===e&&(e={});var{successList:t=[]}=e,s=t[0];0===t.length?Object(o.a)("商品条码未录入，请联系营业员"):t.length>1?Object(r.a)().dmc.navigate("Search",{q:a,searchType:2}):Object(r.a)().dmc.navigate("GoodsDetail",{alias:s.alias})})}})}},p0d3:function(e,t,a){a.r(t);var o=a("taYb"),r=a("j02o"),s=a("2wjL"),h=a("GXW/"),c=a("V6ql");Component({behaviors:[h.a],options:{addGlobalClass:!0},properties:{componentData:{type:Object,value:{}},alias:{type:String,value:null}},data:{showSearch:!1,focus:!1,searchText:"",hotSearchKeys:[],placeholder:"搜索商品",borderStyleColor:"",borderStyleHeight:40,searchBg:"",textColor:"",borderMethodStyle:"rect",positionType:0,textAlignMethod:0,positionShowMethod:0,showSearchComponent:!0,historyList:[],showHistory:!0,zIndex:110,showScan:!1},attached(){var e=o.a.toCamelCase(this.data.componentData);c.a.getHotWords().then(t=>{var{chosenWords:a=[],normalWords:o=[],isCover:r=0}=t||{};this.useSearchPageConfig=r;var s=this.useSearchPageConfig?a.concat(o):e.hotSearchKeys;this.setData({hotSearchKeys:s}),this.currentWords=s&&s[0]}),this.setData({placeholder:e.hotSearchKeys.length?e.hotSearchKeys[0]:"搜索商品",borderStyleColor:e.borderStyleColor,borderStyleHeight:e.borderStyleHeight,searchBg:e.color,textColor:e.textColor,borderMethodStyle:0==+e.borderStyleMethod?"rect":"circle",positionType:e.positionType,textAlignMethod:e.textAlignMethod,positionShowMethod:e.positionShowMethod,showSearchComponent:!!e.showSearchComponent,showHistory:void 0===e.showHistory||e.showHistory,zIndex:e.zIndex||110,showScan:!!e.showScan})},methods:{search_handleSearchBarTap(){var{hotSearchKeys:e=[]}=this.data,t=this.getBannerId(),a={et:"click",ei:"click_search",en:"点击搜索",params:{has_hot_search_keys:Number(e.length>0),banner_id:t,s_type:"search",template_alias:this.data.alias}};this.ensureAppLogger("logger",a);var o={keepWords:this.currentWords||"",banner_id:t};this.useSearchPageConfig||(o.oldHots=this.data.hotSearchKeys),wx.navigateTo({url:s.a.add("/packages/shop/search-page/index",o)})},search_handleSwipeChange(e){var{detail:t}=e.detail;this.currentWords=this.data.hotSearchKeys[t.current]||""},search_handleScanIconClick(){Object(r.a)()}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/search/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/social-fans/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/social-fans/index.js';	define("packages/async-usecenter/components/showcase/social-fans/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FJWI",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FJWI:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("u8kV"),c=a("GFa9"),n=a("svh/"),s=a("2wjL"),r=a("a1Mm"),g=a("lZq6"),u=a("tuFO"),p=a.n(u),d=a("PsFU"),h=a("GrZP"),l=a("Yfvy"),m=a("GXW/"),f=a("z2TJ"),b=a("1q7S"),v=a("lOd/"),O=a("euGD"),_=getApp();Object(o.b)({behaviors:[g.a,m.a,h.a],mapData:Object(i.a)({},Object(n.h)("/",{teamLogo:e=>Object(r.a)(e.shop.logo,"!160x160.jpg"),teamName:e=>e.shop.shop_name})),data:{SUB_TYPE:O.i,MSG_IMG:O.e,LOGO_TYPE:O.c,emptyTitle:" ",canUseOfficialAccount:!1,isJumpH5:!1,publicNumberPath:""},attached(){this.getPublicLink();var{kdtId:e,componentData:t}=this.data,a=Object(d.a)(t,{booleanKeys:["isWeappSupport","isWeappContactSupport"]});"official_account"===a.type&&(a.isWeappSupport=!0,a.isWeappContactSupport=!0,a.subType=O.i.official),a.logo=Object(r.a)(a.logo,"!260x0.jpg"),a.customLogo=Object(r.a)(a.customLogo,"!260x0.jpg"),this.setData({config:a,msgImg:this.getMsgConfig(a).img,messagePath:this.getMessagePath(a,e),canUseOfficialAccount:this.getCanUseOfficialAccount(),isJumpH5:this.checkWxVersion()})},methods:{onContactBack(e){this.onTap(),c.a.contactBack(e)},onTap(){var{componentData:e}=this.data,{type:t}=e,a=getCurrentPages(),o=Object(l.b)(t,{page_url:a[a.length-1].route}),c=v.a[t](e)||{},n=Object(i.a)({banner_id:this.getBannerId(1)},c),s=Object(i.a)({},n,o);this.ensureAppLogger("click_content",s)},getMessagePath(e,t){var a=this.getMsgConfig(e),i={yz_live_code_link:this.getH5Link(e,t),yz_live_code_image:encodeURIComponent(O.b),yz_live_code_desc:a.desc,yz_live_code_title:a.title};return s.a.add(O.a,i)},getCanUseOfficialAccount(){var{scene:e}=wx.getLaunchOptionsSync();return O.h.some(t=>t===+e)},getH5Link(e,t){var{subType:a}=e,i="";return i=a===O.i.group?this.getLiveCodeLink(e,t):this.getOfficialLink(t),encodeURIComponent(i)},getLiveCodeLink(e,t){var{qrcode:a,scene:i}=e;return"https://h5.youzan.com/v3/message/live-qrcode/"+(i===O.g.WeiXinGroup?"group":"member")+"?kdtId="+t+"&activitiesId="+a+"&source=zhangfen"},getOfficialLink:e=>"https://h5.youzan.com/wscshop/officialAccountQrcode?kdtId="+e+"&source=zhangfen",getMsgConfig(e){var{subType:t,scene:a}=e,i="member";return t===O.i.official?i="official":a===O.g.WeiXinGroup&&(i="group"),{title:encodeURIComponent(O.f[i]),desc:encodeURIComponent(O.d[i]),img:O.e[i]}},handleOfficialAccountLoadError(){this.setData({canUseOfficialAccount:!1})},handleButtonClick(){var e=this.getH5QrCodeLink();wx.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(e)})},getH5QrCodeLink(){var{qrcode:e}=this.data.config||{},t=_.getKdtId();return p()(s.a.add("/v3/message/live-qrcode/member",{kdtId:t,activitiesId:e}),"h5",t)},checkWxVersion(){var{version:e}=wx.getSystemInfoSync();return-1!==Object(f.a)(e,"8.0.8")},getPublicLink(){Object(b.a)().then(e=>{if(e){var t=e.wx_attention_article&&JSON.parse(e.wx_attention_article),{url:a}=t||{};this.setData({publicNumberPath:a})}})},handleJumpPublic(){if(this.data.publicNumberPath){var e=Date.parse(new Date),t=this.data.publicNumberPath+"?t="+e;c.a.navigate({url:"/pages/common/webview-page/index?src="+encodeURIComponent(t)})}}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/social-fans/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/store/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/store/index.js';	define("packages/async-usecenter/components/showcase/store/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WR9p",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WR9p:function(e,a,t){t.r(a);var r=t("Fcif"),s=t("u8kV"),i=t("svh/"),o=t("taYb"),n=t("lZq6"),h=t("GXW/");Object(s.b)({behaviors:[n.a,h.a],mapData:Object(r.a)({},Object(i.h)("/",{teamName:e=>e.shop.shop_name})),data:{itemData:{}},attached(){var{componentData:e}=this.properties,a=Object(r.a)({},o.a.toCamelCase(e));this.setData({itemData:a})},methods:{linkStore(){var e=getCurrentPages(),a=e[e.length-1].route;if("pages/home/dashboard/index"!==a&&"packages/home/dashboard/index"!==a){var t=this.getBannerId();this.triggerEvent("jumpToLink",{type:"homepage",item:{},extra:{banner_id:t}})}else wx.showToast({title:"您已经在店铺首页了",icon:"none"})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/store/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/storeinfo/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/storeinfo/index.js';	define("packages/async-usecenter/components/showcase/storeinfo/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5hcY",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5hcY":function(o,e,t){t.r(e);var r=t("Fcif"),a=t("u8kV"),s=t("svh/"),i=t("a1Mm"),n=t("lZq6");Object(a.b)({behaviors:[n.a],mapData:Object(r.a)({},Object(s.h)("/",{logoImg:o=>Object(i.a)(o.shop.logo,"!160x160.jpg"),storeName:o=>o.shop.shop_name})),data:{bgImg:"",goodsTotal:0,goodsNew:0,promoType:"",promotionDesc:"",storeStyle:0,storeNameClass:""},attached(){var{componentData:o={}}=this.data,e=this.getPromotionInfo(o),{background_image:t,goods_total:r,goods_new:a,store_info_style:s}=o,{promotionType:n,promotionDesc:m}=e;this.setData({bgImg:Object(i.a)(t,"!730x0.jpg"),goodsTotal:r,goodsNew:a,promotionType:n,promotionDesc:m,storeStyle:s,storeNameClass:this.getStoreNameClass(s,m)})},methods:{getPromotionInfo(o){var e={promotionType:"",promotionDesc:""},{meet_reduce:t}=o;if(!t)return e;var{reward_detail:r}=t;if(!r)return e;e.promotionType=r.type||"满减";var a=r.content||[];if(a.length>=0){var s=[];a.forEach(o=>{o.forEach(o=>{s.push(o.title)})}),e.promotionDesc=s.join("，")}return e},handleNavigate(o){var{linkType:e}=o.target.dataset;this.triggerEvent("navigate",{linkType:e})},getStoreNameClass(o,e){var t="store-name-"+o;return"0"!=o||e||(t+=" store-name-no-activity-container"),t}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/storeinfo/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/tag-list-top/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/tag-list-top/index.js';	define("packages/async-usecenter/components/showcase/tag-list-top/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("p+Jq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"p+Jq":function(t,e,a){a.r(e);var s=a("taYb"),i=a("lZq6"),o=a("GXW/");Component({behaviors:[i.a,o.a],properties:{templateId:{type:Number,value:0}},data:{tags:{tabs:[],scroll:!0,height:44,isSticky:!1},goodsList:{},activeTab:0,loggerParams:{}},attached(){this.initComponent()},canPullDownRefresh:!1,methods:{onPullDownRefresh(){this.isComponentHide||(this.canPullDownRefresh?this.refreshComponent():this.canPullDownRefresh=!0)},refreshComponent(){this.setData({tabs:[]},()=>{this.initComponent()})},initComponent(){var{componentData:t,kdtId:e,appId:a,offlineId:i,extraData:o,isPlugin:r,templateId:n}=this.properties,l=s.a.toCamelCase(t),{tabs:g=[],goodsListConfig:d,tagsConfig:h,isShowAllGoodsTag:m=!1}=l,p=1==+h.sticky;m&&-1===g.findIndex(t=>t.isGlobalTag)&&g.unshift({alias:"tagsAll",isGlobalTag:!0,goodsNumber:Number.MAX_VALUE,tagName:"全部",title:"全部"}),g.map((t,e)=>(t.tagIndex=e,t));var u={scroll:g.length>4,height:44,isSticky:p,navStyle:+h.navStyle},c=this.computedLoggerParams(),b=s.a.toCamelCase(d);this.setData({tags:u,tabs:g,goodsListConfig:b,extra:{kdtId:e,appId:a,offlineId:i,extraData:o,isPlugin:r,templateId:n},loggerParams:c,activeTab:0})},computedLoggerParams(){return{extraParams:this.getComponentLoggerExtraParams(),bannerId:this.getBannerId("x.x")}},handleGoodsBuy(t){this.triggerEvent("buy",t.detail)},tabChange(t){var{index:e}=t.detail;this.setData({activeTab:e})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/tag-list-top/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/tag-list-top/tab-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.js';	define("packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vWJZ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cqgp:function(e,t,a){var i=function(){return(i=Object.assign||function(e){for(var t,a=1,i=arguments.length;a<i;a++)for(var s in t=arguments[a])Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s]);return e}).apply(this,arguments)};t.a=function(e){var t=e.profitRange,a=void 0===t?[]:t,s=e.commissionSendType,o=void 0===s?0:s,r=e.customPointsName,n=void 0===r?"积分":r,m=e.commissionConfigDTO,l=a[0],d=a[1],c=function(e){var t=e.sendType,a=e.pointsName,i=e.config,s=e.maxCommission,o=e.minCommission,r=!!t;if(r&&i){var n=i.everyMoneyFen,m=void 0===n?0:n,l=i.points,d=void 0===l?0:l;s=parseInt(String(Math.floor(s/m)*d),10),o=parseInt(String(Math.floor(o/m)*d),10)}else s/=100,o/=100;return{maxCommissionStr:r?""+s+a:"¥"+s,minCommissionStr:r?""+o+a:"¥"+o,maxCommissionAmount:s,minCommissionAmount:o}}({sendType:o,pointsName:n,config:m,maxCommission:d=d||l,minCommission:l}),u=c.maxCommissionStr,g=c.minCommissionStr,p=c.maxCommissionAmount,h=p!==c.minCommissionAmount,v={commissionText:"分享后最高赚"+u,commissionRangeText:"分享后预计可赚 "+g+" - "+u,commissionRange:a,maxCommission:p,unit:n,maxCommissionStr:p>0?u:"",isMultiCommission:h};return i(i({},v),{compatibleCommissionText:h?v.commissionRangeText:v.commissionText,compatibleCommission:h?g+" - "+u:u})}},vWJZ:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("2wjL"),o=a("taYb"),r=a("GrZP"),n=a("GFa9"),m=a("YeA1"),l=a("lCVF"),d=a.n(l),c=a("cqgp"),u=a("dzZd"),g=a("vKc2"),p=getApp(),{dmc:h}=Object(m.a)();Component({type:"tag-list-top-item",behaviors:[r.a],options:{addGlobalClass:!0},properties:{tagItem:{type:Object,value:{}},activeTab:{type:Number,value:0,observer(){this.initTabList()}},goodsListConfig:{type:Object,value:{}},extraData:{type:Object,value:{}},loggerParams:{type:Object,value:{}}},data:{page:1,loading:!1,nodata:!1,loaded:!1,goodsList:[],hasInit:!1,curActiveTab:0,isSwipeLayout:!1,skeletonNumber:0,showTags:!1},attached(){this.computedLayout();var{tagItem:{tagIndex:e}}=this.data;this.setData({curActiveTab:e},()=>{this.initTabList(e)})},methods:{getMoreUrl(e){var{isGlobalTag:t,alias:a,title:i}=e;return t?h.route.readRoute("AllGoodsList").then(e=>e.path):h.route.createUrl("GoodsTag",{alias:a,title:i}).then(e=>e.url)},computedLayout(){var{goodsListConfig:{layout:e},tagItem:{isGlobalTag:t,title:a,alias:i}}=this.data;this.getMoreUrl({isGlobalTag:t,alias:i,title:a}).then(t=>{this.setData({isSwipeLayout:6==+e,moreUrl:t})})},initTabList(){var{curActiveTab:e,hasInit:t,activeTab:a}=this.data;t||+e!=+a||this.setData({hasInit:!0},()=>{this.fetchGoodsByAlias()})},fetchGoodsByAlias(){var e,t,a,{loaded:i,loading:s}=this.data;if(!i&&!s){var{extraData:{kdtId:r,appId:n,offlineId:m,templateId:l},page:d,tagItem:{alias:c,isGlobalTag:g=!1}}=this.data,h={alias:c,pageSize:10,page:d,kdt_id:r,offlineId:m,app_id:n,json:1,activityPriceIndependent:1,uuid:(null==p||null==(e=p.logger)||null==(t=e.options)||null==(a=t.user)?void 0:a.uuid)||""};1658===l&&(h.needCustomerDiscount=!0),this.setData({loading:!0,skeletonNumber:2},()=>{Object(u.a)(h,g).then(e=>{var{list:t=[],hasMore:a}=o.a.toCamelCase(e);this.setFetchGoods(d,t||[],g?t.length>=10:a||!1)}).catch(()=>{this.setFetchGoods(d,[],!1)})})}},setFetchGoods(e,t,a){var{goodsList:o,tagItem:r,curActiveTab:n,loggerParams:{extraParams:m,bannerId:l}}=this.data,d=[],c=t.map((t,a)=>{var o=n+1+"."+(10*(e-1)+a+1),r=l.replace("x.x",o);t=this.setSalesManRebateInfo(t),(t=this.setMenberDiscount(t)).origin?t.originPrice=t.origin:+t.activityPrice<+t.price&&(t.originPrice=t.price);var c=Object(i.a)({goods_id:t.id,item_id:t.id,item_type:"goods",banner_id:r},m);return d.push(c),t.loggerParams=c,t.preUrl="/pages/goods/detail/index?alias="+t.alias,t.price=t.activityPrice||t.price,(t=this.computedTags(t)).url=s.a.add(t.preUrl,Object(i.a)({banner_id:r},m)),t}),u=1===e?c:[...(o||[]),...c],g=!1;(!a||u.length>r.goodsNumber)&&(g=!0,u=u.slice(0,r.goodsNumber));var p=g&&0===u.length;this.setData({goodsList:u,page:e+1,loaded:g,loading:!1,nodata:p,skeletonNumber:0},()=>{var{tagItem:{alias:e},isSwipeLayout:t}=this.data;t&&this.selectComponent("#cap-tab-list-"+e).setLoadStatus({loading:!1,swipeFinished:g})}),this.ensureAppLogger("view",d)},computedTags(e){var{activityInfos:t=[]}=e;return t&&t.length?(this.setData({showTags:!0}),e.tagsList=t.map(t=>{var{type:a,labelThemeType:i,activityAlias:o,activityId:r}=t;return t.theme=i,t.theme===g.l.other&&(t.color=g.m),a===g.e.SECKILL&&o&&(e.preUrl="/packages/goods/seckill/index?alias="+o),a===g.e.HELPCUT&&r&&(e.preUrl=s.a.add("/packages/goods/help-cut/index",{alias:e.alias,activityId:r,type:"helpcut"})),t}),e=this.computedMenberActivity(e)):e},computedMenberActivity:e=>(e.tagsList.find(e=>{var{type:t}=e;return g.g.includes(t)})&&(e.tagsList=e.tagsList.filter(e=>{var{type:t}=e;return!g.h.includes(t)})),e),setSalesManRebateInfo(e){var{maxCommissionStr:t}=Object(c.a)({profitRange:[e.salesmanRebateMaxPrice],commissionSendType:e.salesmanCommissionSendType,commissionConfigDTO:e.salesmanCommissionConfigDTO,customPointsName:e.customPointsName}),a=!!t,i=!!+e.guideCommission;if(e.showExtra=a||e.extension&&(e.extension.openSalesmanBooth||e.extension.openGuideBooth)||i,e.extra=[],e.showExtra)if(a)e.extra.push({text:"最高赚 "+t});else if(i){var s=d()(Number(e.guideCommission));e.extra.push({text:"预计赚"+s+"元"})}return e},setMenberDiscount(e){if(e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra.find(e=>e.text&&""!==e.text.trim()))return e;var t=!!e.showRecommendedCard,a=!!e.recommendedCard;return t&&(e.showExtra=!0),e&&e.extra&&Array.isArray(e.extra)&&0===e.extra.length&&a?e.extra.push({text:e.recommendedCard,color:"#999999"}):e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra[e.extra.length-1]&&a?(e.extra[e.extra.length-1].text=e.recommendedCard,e.extra[e.extra.length-1].color="#999999"):(e.extra=[],a&&e.extra.push({text:e.recommendedCard,color:"#999999"})),e},handleGoodsBuy(e){this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){var{detail:{url:t}}=e;n.a.navigate({url:t})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/tag-list-top/tab-list/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/text/index.js';	define("packages/async-usecenter/components/showcase/text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("22oS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"22oS":function(t,e,a){a.r(e);var i=a("Fcif"),n=a("taYb"),r=a("lZq6"),o=a("GXW/"),s=a("94yW");Component({behaviors:[r.a,o.a],data:{hasLink:!1},attached(){var{componentData:t}=this.properties,e=n.a.toCamelCase(t);e.extraData=n.a.toCamelCase(t.extraData);var{text:a,bgColor:r}=e;this.setData(Object(i.a)({hasLink:e.linkType||e.linkUrl},Object(s.a)(e),{text:a,bgColor:r,linkTextStyle:this.computeLinkTextStyle(e),linkTextClass:this.computeLinkTextClass(e)}))},methods:{computeLinkTextStyle(t){var{textAlign:e,color:a,fontSize:i}=t;return"text-align:"+e+"; color:"+a+"; font-size: "+i+"px;"},computeLinkTextClass(t){var{isLinkText:e,showSplitLine:a}=t,i=[];return e&&i.push("cap-text--has-link"),a&&i.push("cap-text--has-line"),i},handleNavigate(){var{componentData:t}=this.properties,e=this.getBannerId(),a=n.a.toSnakeCase(t);this.triggerEvent("jumpToLink",{type:a.link_type,item:a,extra:{banner_id:e}})},handleContactBack(t){var{detail:e={}}=t;this.triggerEvent("contactback",e)}}})},"94yW":function(t,e,a){a.d(e,"a",function(){return r}),a.d(e,"b",function(){return o});var i=a("taYb"),n=a("7WUL");function r(t){var{extraData:e={}}=t;return{linkType:"weapplink"===t.linkType&&2==e.linkType?"otherWeapp":t.linkType||"",appId:e.otherWeappAppid||"",path:e.otherWeappLink||"",useShortLink:+e.useShortLink||0,shortLink:e.shortLink||""}}var o=function(t,e){void 0===t&&(t={}),void 0===e&&(e=[]);var a=n.c.concat([void 0,"",...e]);t=i.a.toCamelCase(t);var{linkType:r,linkUrl:o}=t;return a.indexOf(r)>=0||"link"===r&&/mp.weixin.qq.com\/s/.test(o)}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/text/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/title-text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/title-text/index.js';	define("packages/async-usecenter/components/showcase/title-text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("r7VO",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,t,i){i.d(t,"a",function(){return r}),i.d(t,"b",function(){return s});var a=i("taYb"),n=i("7WUL");function r(e){var{extraData:t={}}=e;return{linkType:"weapplink"===e.linkType&&2==t.linkType?"otherWeapp":e.linkType||"",appId:t.otherWeappAppid||"",path:t.otherWeappLink||"",useShortLink:+t.useShortLink||0,shortLink:t.shortLink||""}}var s=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var i=n.c.concat([void 0,"",...t]);e=a.a.toCamelCase(e);var{linkType:r,linkUrl:s}=e;return i.indexOf(r)>=0||"link"===r&&/mp.weixin.qq.com\/s/.test(s)}},r7VO:function(e,t,i){i.r(t);var a=i("Fcif"),n=i("taYb"),r=i("lZq6"),s=i("GXW/"),o=i("PVBr"),l=i("94yW"),c=i("PsFU"),h=i("O09k"),k=i("Y5TF");Component({behaviors:[o.a,r.a,s.a],data:{wrapClass:"",isWx:!1,isWxFollow:!0,showSub:!1,showLinkText:!0,showLinkArrow:!0,onlyLinkText:!1,alignRight:!1,linkHeightStyle:"",titleFontStyle:"",descFontStyle:""},attached(){var e=Object(c.a)(this.properties.componentData,{numberKeys:["templateType","align","titleSize","descSize","titleWeight","descWeight","linkStyle","wxLinkType"],booleanKeys:["showDivider","isLink"],link:e=>Object(a.a)({},e,Object(l.a)(e)),wxLink:e=>Object(a.a)({},e,Object(l.a)(e))});this.setData(Object(a.a)({},e),()=>{this.setComputedData()})},methods:{setComputedData(){var e={};Object.keys(k.a).forEach(t=>{e[t]=k.a[t].call(this)}),this.setData(e)},handleNavigate(){var{isWx:e,link:t,wxLink:i}=this.data,a=e?i:t,{linkType:r,linkId:s}=a;this.sendClickLogger(),"video_number"===r&&Object(h.a)(s)||this.navigateIncludeShelf(n.a.toSnakeCase(a))},handleContactBack(e){var{detail:t={}}=e;this.triggerEvent("contactback",t)},sendClickLogger(){this.ensureAppLogger("logger",{et:"click",ei:"click_content",en:"链接点击",params:Object(a.a)({banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/title-text/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/title/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/title/index.js';	define("packages/async-usecenter/components/showcase/title/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tCCd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(t,e,a){a.d(e,"a",function(){return r}),a.d(e,"b",function(){return l});var i=a("taYb"),n=a("7WUL");function r(t){var{extraData:e={}}=t;return{linkType:"weapplink"===t.linkType&&2==e.linkType?"otherWeapp":t.linkType||"",appId:e.otherWeappAppid||"",path:e.otherWeappLink||"",useShortLink:+e.useShortLink||0,shortLink:e.shortLink||""}}var l=function(t,e){void 0===t&&(t={}),void 0===e&&(e=[]);var a=n.c.concat([void 0,"",...e]);t=i.a.toCamelCase(t);var{linkType:r,linkUrl:l}=t;return a.indexOf(r)>=0||"link"===r&&/mp.weixin.qq.com\/s/.test(l)}},tCCd:function(t,e,a){a.r(e);var i=a("Fcif"),n=a("taYb"),r=a("lZq6"),l=a("GXW/"),o=a("94yW"),s={0:"left",1:"center",2:"right"};Component({behaviors:[r.a,l.a],data:{showMethodStyle:"left",titleClass:"",weappLinkData:{title:"",url:"",isShow:!1}},attached(){var{componentData:t}=this.properties,e=n.a.toCamelCase(t),{link:a={},wxLink:r={},titleTemplate:l=0,title:c,subTitle:h,backgroundColor:p="#fff",wxDate:k="",wxAuthor:u="",wxLinkTitle:d="",showMethod:f}=e,w=0==+l?a:r,{weappLinkData:v={}}=this.data,{title:b="",link_url:x=""}=r;v.title=d||b,v.url=x,v.isShow=!(!v.title&&!v.url),this.setData(Object(i.a)({},Object(o.a)(w),{titleClass:1==+l||["#fff","#ffffff"].indexOf(p)>-1?"sc-title--no-line":"",showMethodStyle:s[+f],type:l,title:c,subTitle:h,backgroundColor:p,link:a,wxDate:k,wxAuthor:u,wxLink:r,weappLinkData:v}))},methods:{handleNavigate(t){var e={banner_id:this.getBannerId()},{type:a}=t.currentTarget.dataset,n={};switch(a){case"link":n=this.data.link;break;case"wx":n=this.data.wxLink;}this.triggerEvent("jumpToLink",Object(i.a)({},n,{extra:e}))},handleContactBack(t){var{detail:e={}}=t;this.triggerEvent("contactback",e)}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/title/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-bargain/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-bargain/index.js';	define("packages/async-usecenter/components/showcase/ump-bargain/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Id0+",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"Id0+":function(t,e,a){a.r(e);var i=a("Fcif"),n=a("taYb"),s=a("2wjL"),o=a("lZq6"),r=a("GXW/"),d=a("1xMm"),c=a("tT6x"),u=a("P98b"),g=a("GFa9");Component({behaviors:[o.a,r.a],properties:{redirectType:{type:Number,value:3},pageData:{type:Object,value:{}},pageUtils:{type:Object,value:{}},pageRandomString:{type:String,value:"",observer(t){var{itemData:e}=this.data;e.type&&this.refreshCountDown(t)}}},data:{itemData:{},isLoading:!0},attached(){this.setData({isLoading:!0},()=>{this.getLimitDiscountData()})},methods:{onPullDownRefresh(){this.getLimitDiscountData()},refreshCountDown(t){var{itemData:e}=this.data,{list:a=[]}=e,n=Object(u.c)("itemData.list",a,t);this.setData(Object(i.a)({},n,{isComponentShow:!0,isLoading:!1}))},getLimitDiscountData(){var{componentData:t={},kdtId:e}=this.data,{activityIds:a,goods:i=[],itemIds:s,goodsNum:o,accessToken:r="",uniqueIdentifier:c=""}=n.a.toCamelCase(t),u=i.map(t=>t.itemId);1==+t.goods_source?Object(d.b)({kdtId:e,activityIds:a.join(","),goodsIds:s||u.join(","),accessToken:r,uniqueIdentifier:c}).then(t=>{this.initListData(t)}):0==+t.goods_source&&Object(d.a)({kdtId:e,goodsNum:o,sortField:"start_at",page:1,accessToken:r,uniqueIdentifier:c}).then(t=>{t&&t.list.length>0&&this.initListData(t.list)})},initListData(t){var{componentData:e={}}=this.data,a=Object(c.a)(Object(i.a)({},e,{goods:t})),n=[];a.list.map((t,e)=>{var{id:a,alias:o,goodsId:r}=t,d=this.getBannerId(e+1),c=Object(i.a)({goods_id:r,banner_id:d,item_type:"goods",item_id:r,act_type:6,act_id:a+"",component:this.getComponentLoggerType()},this.getComponentLoggerExtraParams());return n.push(c),t.loggerParams=c,t.url=s.a.add("/packages/goods/help-cut/index",Object(i.a)({alias:o,type:"helpcut",activityId:a,banner_id:d},this.getComponentLoggerExtraParams())),t}),this.ensureAppLogger("view",n),this.setData({itemData:a,isLoading:!1,isComponentShow:!0})},handleGoodsBuy(t){g.a.navigate({url:t.detail.url})}}})},P98b:function(t,e,a){a.d(e,"a",function(){return o}),a.d(e,"b",function(){return r}),a.d(e,"c",function(){return d});var i=a("z2Cc"),n=a("Xq7Z");function s(t){return+t===i.a.NOT_START}function o(t){var{startAt:e,endAt:a,activityStatus:n}=t,o=new Date().getTime();return s(n)?e-o:n===i.a.END?0:a-o}function r(t,e){var{itemIndex:a}=t,i=+e===n.g.HYBRID&&a%3==0,o=+e===n.g.BIG||i;return s(t.activityStatus)?o?"距开始仅剩":"距开始":o?"距结束仅剩":"距结束"}function d(t,e,a,n){var s={};return e.forEach((e,o)=>{var{activityStatus:r,startAt:d,endAt:c}=e,u=function(t,e,a,n){var s=e?1e3*e:Date.now(),o=t;r=o,"[object Undefined]"===Object.prototype.toString.call(r)&&(o=s<a?i.a.NOT_START:s>=a&&s<n?i.a.START:i.a.END);var r;return o}(r,null,d,c);if(u!==r){var g=+u===i.a.END;if(s[t+"["+o+"].activityStatus"]=u,s[t+"["+o+"].isEnd"]=g,"function"==typeof n){var m=n(e,o,+u)||{};Object.keys(m).forEach(e=>{s[t+"["+o+"]."+e]=m[e]})}}s[t+"["+o+"].pageRandomString"]=a}),s}},z2Cc:function(t,e,a){a.d(e,"a",function(){return i});var i={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-bargain/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-groupon/index.js';	define("packages/async-usecenter/components/showcase/ump-groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lO+0",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P98b:function(t,e,a){a.d(e,"a",function(){return s}),a.d(e,"b",function(){return r}),a.d(e,"c",function(){return d});var i=a("z2Cc"),o=a("Xq7Z");function n(t){return+t===i.a.NOT_START}function s(t){var{startAt:e,endAt:a,activityStatus:o}=t,s=new Date().getTime();return n(o)?e-s:o===i.a.END?0:a-s}function r(t,e){var{itemIndex:a}=t,i=+e===o.g.HYBRID&&a%3==0,s=+e===o.g.BIG||i;return n(t.activityStatus)?s?"距开始仅剩":"距开始":s?"距结束仅剩":"距结束"}function d(t,e,a,o){var n={};return e.forEach((e,s)=>{var{activityStatus:r,startAt:d,endAt:u}=e,l=function(t,e,a,o){var n=e?1e3*e:Date.now(),s=t;r=s,"[object Undefined]"===Object.prototype.toString.call(r)&&(s=n<a?i.a.NOT_START:n>=a&&n<o?i.a.START:i.a.END);var r;return s}(r,null,d,u);if(l!==r){var c=+l===i.a.END;if(n[t+"["+s+"].activityStatus"]=l,n[t+"["+s+"].isEnd"]=c,"function"==typeof o){var h=o(e,s,+l)||{};Object.keys(h).forEach(e=>{n[t+"["+s+"]."+e]=h[e]})}}n[t+"["+s+"].pageRandomString"]=a}),n}},flXC:function(t,e,a){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},"lO+0":function(t,e,a){a.r(e);var i=a("Fcif"),o=a("2wjL"),n=a("zMoS"),s=a("taYb"),r=a("3tyi"),d=a("GFa9"),u=a("lZq6"),l=a("flXC"),c=a("GXW/"),h=a("P98b"),g=a("z2Cc"),p=a("z6H/"),f={NORMAL:0,LUCKY:1,OLD_NEW:2,LADDER:3};Component({behaviors:[u.a,l.a,c.a],properties:{componentData:{type:Object,value:{},observer(t){t.skipFetch&&this.setItemData(t)}},redirectType:{type:Number,value:3},pageRandomString:{type:String,value:"",observer:"updateCountDown"}},data:{itemData:{list:[]},loading:!1,canFinish:!1,finished:!1,page:0,isSwipe:!1,skeletonNumber:0},attached(){this.setItemData(this.data.componentData)},methods:{onPullDownRefresh(){if(!this.isManualPullDown)return this.isManualPullDown=!0,void this.updateCountDown(this.properties.pageRandomString);this.handleLoad(!0)},setItemData(t){if(t.skipFetch)this.setData({itemData:s.a.toCamelCase(t)});else{var e=s.a.toCamelCase(t),a=Object(r.a)(e,["grouponType","showPrice","hideGoodsSold","isGrouponPro"]);e.moreUrl="/packages/shop/goods/group/index?pageType=groupon&component="+JSON.stringify(a),this.setData({itemData:e,isSwipe:6===e.layout})}},updateCountDown(t){var{itemData:e,loading:a}=this.data;if(!a){var i=Object(h.c)("itemData.list",e.list,t,(t,e,a)=>{if(a===g.a.END&&"去看看"!==t.buttonText)return{buttonText:"去看看"}});this.setData(i)}},handleLoad(t){var{loading:e}=this.data;e||(this.isPullDownRefresh=!1,"boolean"==typeof t&&t&&(this.isPullDownRefresh=!0,this.setData({canFinish:!1,finished:!1,page:0})),this.obtain().then(this.handleLoadSuccess.bind(this)).catch(this.handleLoadFail.bind(this)))},obtain(){var{kdtId:t,itemData:e,loading:a,page:o}=this.data,{grouponType:n="0",goodsSource:s,orderRule:r,hideGoodsSold:d,activityIds:u=[],isGrouponPro:l=!1}=e,c=this.getIdsByPage(u,o),h=c.join(",");return a?Promise.reject():(this.setData({loading:!0,skeletonNumber:0==+s||c.length>2?2:c.length}),+n===f.LUCKY?Object(p.c)({kdtId:t,pageSize:10,page:o+1,activityIds:h}):[f.OLD_NEW,f.LADDER].indexOf(+n)>=0?Object(p.b)({kdtId:t,grouponType:n,hideSoldOutGoods:d,pageSize:10,page:o+1,activityIds:h}):0==+s?Object(p.a)(Object(i.a)({kdtId:t,orderRule:r,hideSoldOutGoods:d,pageSize:10,page:o+1},l&&{activityMode:0})):Object(p.d)({kdtId:t,activityIds:h,hideSoldOutGoods:d}))},handleLoadSuccess(t){var{list:e=[],count:a}=t,{itemData:i,page:o,canFinish:s}=this.data,{list:r=[],goodsSource:d,goodsNum:u,grouponType:l=0,hideGoodsSold:c=0}=i,h={page:o+1,loading:!1,skeletonNumber:0},g=r;if(0===o&&(g=[],this.diffCount=0),e=e.filter(t=>{if(0==+Object(n.a)(t,"goodsInfo.isDisplay",1))return this.diffCount++,!1;if([f.OLD_NEW,f.LADDER].indexOf(+l)>=0){if(+c&&+t.isSoldout)return this.diffCount++,!1;if(0==+d&&Object(n.a)(t,"goodsInfo.inHideGroup"))return this.diffCount++,!1}return!0}),e=this.format(e,g.length),0==+d?((e=g.concat(e).slice(0,+u)).length>=Math.min(+u,+a-this.diffCount)||10*(o+1)>=+a)&&(h.finished=!0):(e=g.concat(e),s&&(h.finished=!0)),0===o)h["itemData.list"]=e;else for(var p=g.length;p<e.length;p++)h["itemData.list["+p+"]"]=e[p];this.setData(h,()=>{this.updateSwipeStatus()})},handleLoadFail(t){this.setData({loading:!1,finished:!0,skeletonNumber:0},()=>{this.updateSwipeStatus()})},handleItemClick(t){var{detail:{url:e}}=t;d.a.navigate({url:e})},updateSwipeStatus(){var{isSwipe:t,loading:e,finished:a}=this.data;t&&this.selectComponent("#cap-groupon").setLoadStatus({loading:e,swipeFinished:a,isPullDownRefresh:this.isPullDownRefresh})},getIdsByPage(t,e){var a=10*e,i=a+10;return i>=t.length&&this.setData({canFinish:!0}),t.slice(a,i)},format(t,e){void 0===t&&(t=[]),void 0===e&&(e=0);var{grouponType:a,goodsSource:n,showGrouponNum:s,goodsNum:r}=this.data.itemData,d=[],u=t.map(t=>{var u,{alias:l,id:c,extraTagText:h,goodsId:g,goodsInfo:p={}}=t,m=this.getBannerId(++e),D=Object(i.a)({banner_id:m,item_id:g||p.id,item_type:"goods",goods_id:g,act_type:4,act_id:c+"",component:this.getComponentLoggerType()},this.getComponentLoggerExtraParams());return u=+a===f.LUCKY?o.a.add("/packages/goods/lucky-draw-group/index",Object(i.a)({alias:l,type:"luckyDrawGroup",activityId:c,banner_id:m},this.getComponentLoggerExtraParams())):o.a.add("/packages/goods/groupon/index",Object(i.a)({alias:l,banner_id:m},this.getComponentLoggerExtraParams())),(1==+n||e<=r)&&d.push(D),t.loggerParams=D,t.url=u,t.extraTagText=s?h:"",t});return this.ensureAppLogger("view",d),u}}})},z2Cc:function(t,e,a){a.d(e,"a",function(){return i});var i={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-groupon/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-seckill/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-seckill/index.js';	define("packages/async-usecenter/components/showcase/ump-seckill/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZvLn",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P98b:function(t,e,a){a.d(e,"a",function(){return n}),a.d(e,"b",function(){return r}),a.d(e,"c",function(){return d});var i=a("z2Cc"),o=a("Xq7Z");function s(t){return+t===i.a.NOT_START}function n(t){var{startAt:e,endAt:a,activityStatus:o}=t,n=new Date().getTime();return s(o)?e-n:o===i.a.END?0:a-n}function r(t,e){var{itemIndex:a}=t,i=+e===o.g.HYBRID&&a%3==0,n=+e===o.g.BIG||i;return s(t.activityStatus)?n?"距开始仅剩":"距开始":n?"距结束仅剩":"距结束"}function d(t,e,a,o){var s={};return e.forEach((e,n)=>{var{activityStatus:r,startAt:d,endAt:c}=e,l=function(t,e,a,o){var s=e?1e3*e:Date.now(),n=t;r=n,"[object Undefined]"===Object.prototype.toString.call(r)&&(n=s<a?i.a.NOT_START:s>=a&&s<o?i.a.START:i.a.END);var r;return n}(r,null,d,c);if(l!==r){var u=+l===i.a.END;if(s[t+"["+n+"].activityStatus"]=l,s[t+"["+n+"].isEnd"]=u,"function"==typeof o){var h=o(e,n,+l)||{};Object.keys(h).forEach(e=>{s[t+"["+n+"]."+e]=h[e]})}}s[t+"["+n+"].pageRandomString"]=a}),s}},ZvLn:function(t,e,a){a.r(e);var i=a("Fcif"),o=a("x5Yp"),s=a("2wjL"),n=a("taYb"),r=a("d6eC"),d=a("lZq6"),c=a("flXC"),l=a("WEVV"),u=a("GXW/"),h=a("P98b"),g=a("Xq7Z"),p=a("RuCO"),v=a("GFa9"),m="update_countdown",L="update_list";Component({behaviors:[d.a,c.a,u.a,l.a],properties:{redirectType:{type:Number,value:3},pageRandomString:{type:String,value:"",observer(){var{itemData:t}=this.data;t.type&&this.initSeckill(m)}}},data:{itemData:{},isComponentShow:!1,isLoading:!1,page:1,skeletonNumber:0},attached(){this.accumulativeDataLength=0,this.initSeckill(L)},methods:{onPullDownRefresh(){this.initSeckill(L)},initSeckill(t){var{isLoading:e,componentData:a={}}=this.data;if(!e){var o=n.a.toCamelCase(a),s={isLoading:!0};t===L&&(s=Object(i.a)({},s,{isSwipeLayout:this.checkIsSwipeLayout(o.layout),page:1,itemData:o,needLoadMore:!0})),this.setData(s,()=>{t===L?this.getSeckillData():t===m&&this.refreshCountDown()})}},getSeckillData(){var{componentData:t={},kdtId:e,page:a,isSwipeLayout:d,itemData:c={}}=this.data,{layout:l}=c,{activityId:u,activityIds:h=[],seckillIds:v,hideGoodsEnd:m="1",hideGoodsSold:L="1",goodsEndType:D="1"}=n.a.toCamelCase(t),f=this.getPageSize(l),S=(u||v||h.join(",")).split(","),y=(a-1)*f,b=S.slice(y,y+f).join(",");Object(p.a)({kdtId:e,seckillIds:b,hideGoodsEnd:m,hideGoodsSold:L,goodsEndType:D,adaptor:!0,showKnowledge:1}).then(t=>{if(!Object(o.a)(t)&&t||t.length){var c=[],l=[];n.a.toCamelCase(t).forEach((t,a)=>{var{id:o,activityAlias:n,goodsId:r,goodsAlias:d}=t,u=this.getBannerId(a+1),h=Object(i.a)({goods_id:r,banner_id:u,item_type:"goods",item_id:r,act_type:6,act_id:o+"",component:this.getComponentLoggerType()},this.getComponentLoggerExtraParams());c.push(h),t.loggerParams=h,t.url=s.a.add("/packages/goods/seckill/index",Object(i.a)({alias:n,goodsAlias:d,banner_id:u},this.getComponentLoggerExtraParams())),t.hideImageStatus=!0;var{goodsType:p}=t;if(+p===g.e.KNOWLEDGE){var v=s.a.add("https://h5.youzan.com/wscvis/edu/prod-detail",{alias:d,ump_alias:n,kdt_id:e,ump_type:"seckill",activityType:"seckill"});t.url="/packages/edu/webview/index?targetUrl="+encodeURIComponent(v),l.push(t)}else l.push(t)}),this.ensureAppLogger("view",c);var u=Object(r.a)(l,"itemData.goodsList",this.data.itemData.goodsList.length);this.accumulativeDataLength+=t.length,this.setData(Object(i.a)({},u))}var h=a*f,p=S.slice(h,h+f),v=p&&0!==p.length;this.setData({isComponentShow:!0,isLoading:!1,needLoadMore:v,page:a+1,skeletonNumber:0},()=>{d&&this.selectComponent("#cap-seckill").setLoadStatus({loading:!1,swipeFinished:!v}),this.handleLoadLessThanPagesize(f)})}).catch(()=>{this.setData({isComponentShow:!0,isLoading:!1,skeletonNumber:0})})},refreshCountDown(){var{itemData:t,pageRandomString:e}=this.data,{goodsList:a=[]}=t,o=Object(h.c)("itemData.goodsList",a,e);this.setData(Object(i.a)({},o,{isComponentShow:!0,isLoading:!1}))},handleGoodsBuy(t){v.a.navigate({url:t.detail.url})},handleLoadLessThanPagesize(t){this.accumulativeDataLength<t?this.handleLoadMore():this.accumulativeDataLength=0},handleLoadMore(){var{isLoading:t,needLoadMore:e}=this.data;!t&&e&&this.setData({isLoading:!0,skeletonNumber:2},()=>{this.getSeckillData()})}}})},d6eC:function(t,e,a){e.a=function(t,e,a){void 0===e&&(e=""),void 0===a&&(a=0);var i={};return t&&0!==t.length&&"string"==typeof e?(t.forEach((t,o)=>{var s=a+o;i[e?e+"["+s+"]":s]=t}),i):i}},flXC:function(t,e,a){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},z2Cc:function(t,e,a){a.d(e,"a",function(){return i});var i={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-seckill/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.js';	define("packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("y0mZ",Object.assign({},require("~/c.js").modules,{P98b:function(t,n,a){a.d(n,"a",function(){return i}),a.d(n,"b",function(){return u}),a.d(n,"c",function(){return c});var e=a("z2Cc"),r=a("Xq7Z");function o(t){return+t===e.a.NOT_START}function i(t){var{startAt:n,endAt:a,activityStatus:r}=t,i=new Date().getTime();return o(r)?n-i:r===e.a.END?0:a-i}function u(t,n){var{itemIndex:a}=t,e=+n===r.g.HYBRID&&a%3==0,i=+n===r.g.BIG||e;return o(t.activityStatus)?i?"距开始仅剩":"距开始":i?"距结束仅剩":"距结束"}function c(t,n,a,r){var o={};return n.forEach((n,i)=>{var{activityStatus:u,startAt:c,endAt:s}=n,f=function(t,n,a,r){var o=n?1e3*n:Date.now(),i=t;u=i,"[object Undefined]"===Object.prototype.toString.call(u)&&(i=o<a?e.a.NOT_START:o>=a&&o<r?e.a.START:e.a.END);var u;return i}(u,null,c,s);if(f!==u){var d=+f===e.a.END;if(o[t+"["+i+"].activityStatus"]=f,o[t+"["+i+"].isEnd"]=d,"function"==typeof r){var v=r(n,i,+f)||{};Object.keys(v).forEach(n=>{o[t+"["+i+"]."+n]=v[n]})}}o[t+"["+i+"].pageRandomString"]=a}),o}},flXC:function(t,n,a){n.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},y0mZ:function(t,n,a){a.r(n);var e=a("P98b"),r=a("flXC");Component({behaviors:[r.a],properties:{goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},layout:{type:Number,value:0}},attached(){var{layout:t,infoData:n={},goodsInfo:a}=this.data,{showCountDown:r}=n;this.setData({isShowTagText:!0,countdownType:"diamond",isShowCountdown:r&&!a.isEnd,timeSeparator:[":",":",":"],countdownText:Object(e.b)(a,t),countdown:Object(e.a)(a)})}})},z2Cc:function(t,n,a){a.d(n,"a",function(){return e});var e={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-timelimited-discount/components/countdown-banner/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.js';	define("packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qqn2",{Qwxn:function(e,t,r){t.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},qqn2:function(e,t,r){r.r(t);var a=r("Qwxn");Component({behaviors:[a.a]})}}); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-timelimited-discount/components/goods-item-expand/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/ump-timelimited-discount/index.js';	define("packages/async-usecenter/components/showcase/ump-timelimited-discount/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uc+5",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P98b:function(t,e,a){a.d(e,"a",function(){return n}),a.d(e,"b",function(){return r}),a.d(e,"c",function(){return d});var i=a("z2Cc"),o=a("Xq7Z");function s(t){return+t===i.a.NOT_START}function n(t){var{startAt:e,endAt:a,activityStatus:o}=t,n=new Date().getTime();return s(o)?e-n:o===i.a.END?0:a-n}function r(t,e){var{itemIndex:a}=t,i=+e===o.g.HYBRID&&a%3==0,n=+e===o.g.BIG||i;return s(t.activityStatus)?n?"距开始仅剩":"距开始":n?"距结束仅剩":"距结束"}function d(t,e,a,o){var s={};return e.forEach((e,n)=>{var{activityStatus:r,startAt:d,endAt:u}=e,l=function(t,e,a,o){var s=e?1e3*e:Date.now(),n=t;r=n,"[object Undefined]"===Object.prototype.toString.call(r)&&(n=s<a?i.a.NOT_START:s>=a&&s<o?i.a.START:i.a.END);var r;return n}(r,null,d,u);if(l!==r){var h=+l===i.a.END;if(s[t+"["+n+"].activityStatus"]=l,s[t+"["+n+"].isEnd"]=h,"function"==typeof o){var c=o(e,n,+l)||{};Object.keys(c).forEach(e=>{s[t+"["+n+"]."+e]=c[e]})}}s[t+"["+n+"].pageRandomString"]=a}),s}},flXC:function(t,e,a){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(t,e,a){e.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(t){this.selectComponent("#cap-goods-layout").setSwipeStatus(t)},handleGoodsBuyClick(t){this.triggerEvent("buy",t.detail)},handleGoodsItemClick(t){this.triggerEvent("item-click",t.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})},"uc+5":function(t,e,a){a.r(e);var i=a("Fcif"),o=a("GgDx"),s=a("taYb"),n=a("2wjL"),r=a("k3AH"),d=a("P98b"),u=a("GXW/"),l=a("lZq6"),h=a("flXC"),c=a("mvTU"),p=a("Xq7Z"),g=a("WEVV"),m=a("GFa9"),y=a("e9ro"),v=a("ZnHA"),w=a("vfbc"),{new2captain:f,old2new:T}=o.a;Component({behaviors:[c.a,l.a,h.a,u.a,g.a],properties:{redirectType:{type:Number,value:3},pageRandomString:{type:String,value:"",observer(){var{itemData:t}=this.data;t.type&&this.setData({isLoading:!0},()=>{this.refreshCountDown()})}}},limit:0,data:{itemData:{list:[]},curGoodsList:[],infoData:{},isComponentShow:!1,isLoading:!0,page:0,loadFinished:!1,showCountdownBanner:!1,skeletonDefaultNumber:v.f},attached(){this.init()},detached(){this.recycleCdFn&&(this.recycleCdFn(),this.recycleCdFn=null)},methods:{init(){var{componentData:t={}}=this.data,{layout:e=null,size:a=null}=t,{infoData:i,itemData:o}=this.computeItemData(t);this.setData({isSwipeLayout:this.checkIsSwipeLayout(e||a),showCountdownBanner:i.showCountDown&&this.computeIsThreeOrSwipe(e),camelComponentData:s.a.toCamelCase(t),infoData:i,itemData:o},()=>{this.refreshList()})},reset(){this.setData({curGoodsList:[],isComponentShow:!1,page:0,loadFinished:!1},this.init)},onPullDownRefresh(){var{isLoading:t}=this.data;t||this.reset()},refreshList(){var{kdtId:t="",page:e=0,isSwipeLayout:a,camelComponentData:i={},curGoodsList:o=[]}=this.data,{activityId:s="",goods:n=[],itemIds:r="",v:d="",layout:u}=i,l=n.map(t=>t.itemId||t.goodsId),h=r||l.join(","),c=this.getPageSize(u,h.split(",").length),p=w.h(h,e+1,c).join(",");h&&p?(this.setData({isLoading:!0}),Object(y.a)({kdtId:t,activityId:s,goodsIds:p,v:d}).then(t=>{if(t&&Array.isArray(t.list)){var i=p.split(",").length<c,s={page:e+1,isLoading:!1,loadFinished:i,isComponentShow:!0},{length:n}=t.list,r=o.length;if(n){var d=this.computeGoodsList(t.list),u=0===e?0:r;d.forEach((t,e)=>{s["curGoodsList["+(u+e)+"]"]=t})}this.setData(s,()=>{a&&this.setSwiperStatus(),this.updateCountdown();var{curGoodsList:e=[],itemData:{goods:o=[]}}=this.data;e.length>=o.length&&this.setFinished(),!i&&t.list.length<c&&(this.limit+=t.list.length,this.limit<c?this.refreshList():this.limit=0)})}else this.setFinished()}).catch(()=>{this.setFinished()})):this.setFinished()},computeItemData(t){var{v:e,layout:a}=t,i=null;return{itemData:i=2==+e?void 0===a?f(t):s.a.toCamelCase(t):f(T(t)),infoData:this.computeInfoData(i)}},setSwiperStatus(){this.selectComponent("#cap-goods-layout").setSwipeStatus({loading:!1,swipeFinished:this.data.loadFinished})},computeGoodsList(t){void 0===t&&(t=[]);var{itemData:e,kdtId:a}=this.data,{layout:o}=e,s=[],r=t.map((t,e)=>{var r=this.getBannerId(e+1),d=Object(i.a)({goods_id:t.itemId,item_id:t.itemId,item_type:"limitdiscount",banner_id:r},this.getComponentLoggerExtraParams()),u=n.a.add("/pages/goods/detail/index",Object(i.a)({alias:t.alias,kdt_id:a,banner_id:r},this.getComponentLoggerExtraParams())),l=t.abilityMarkCodeList||[],h=!!l.find(t=>t===v.d.LIVE||t===v.d.CONTENT||t===v.d.COLUMN),c=!!l.find(t=>t===v.d.LIVE||t===v.d.CONTENT||t===v.d.COLUMN||t===v.d.COURSE),p=c&&!h;return t.loggerParams=d,s.push(d),Object(i.a)({},t,{url:u,isSoldout:+t.stockNum<=0,isEnd:w.i(t),showOriginPrice:w.g(t),titleTagText:w.e(t),salePercent:w.f(t),buttonText:null,countdown:w.c(t),countdownText:w.d(t,o),description:t.description||v.b,activityStatus:w.a(t),itemIndex:e,originPrice:t.price,price:t.discountPrice,tag:t.description||v.b,loggerParams:t.loggerParams,isOlEduGoods:h,isEduGoods:c,isOffEduGoods:p})});return this.ensureAppLogger("view",s),r},setFinished(){var{curGoodsList:t}=this.data,e=t.filter(t=>!t.skeleton),a={isLoading:!1,loadFinished:!0};t.length!==e.length&&(a.curGoodsList=e),this.setData(a)},refreshCountDown(){this.updateCountdown(),this.setData({isComponentShow:!0,isLoading:!1})},handleNavigate(t){var{detail:{url:e="",abilityMarkCodeList:a=[],alias:i=""}}=t,{baseUrl:o,extraParams:s}=this.getBaseUlr(e,a,i),r=n.a.add(o,s);m.a.navigate({url:r})},getBaseUlr(t,e,a){var[i="/pages/goods/detail/index",o=""]=t.split("?"),s=e||[],{kdtId:n=""}=this.data,r={};if(s.find(t=>+t===v.d.LIVE))i="/packages/paidcontent/live/index";else if(s.find(t=>+t===v.d.CONTENT))i="/packages/paidcontent/content/index";else if(s.find(t=>+t===v.d.COLUMN))i="/packages/paidcontent/column/index";else if(s.find(t=>+t===v.d.COURSE)){i="/packages/edu/webview/index";var d=encodeURIComponent("https://h5.youzan.com/wscvis/edu/prod-detail?kdt_id="+n+"&alias="+a);r.targetUrl=d}return{baseUrl:i+"?"+o,extraParams:r}},handleLoadMore(){var{loadFinished:t,isLoading:e}=this.data;t||e||this.setData({isLoading:!0},()=>{this.refreshList()})},handleBuyBtnClick(t){this.$emit("buy-btn-click",t)},updateCountdown(){var{curGoodsList:t}=this.data;if(t.length){this.recycleCdFn&&(this.recycleCdFn(),this.recycleCdFn=null);var e=t[0],a=this.updateCountdownData.bind(this),o=this.onCountdownEnd.bind(this),s=Object(d.a)(Object(i.a)({},e,{activityStatus:w.a(e)}));this.recycleCdFn=Object(r.c)(s,{change:a,end:o})}},onCountdownEnd(){var{curGoodsList:t}=this.data;w.a(t[0])===v.a.END?this.setData({"infoData.isEnd":!0,"infoData.closeCoundown":!0}):this.updateCountdown()},updateCountdownData(t,e){var{itemData:a={},curGoodsList:i=[]}=this.data,{layout:o,buttonText:s}=a,n=i[0],r=w.d(n,o);this.setData({"infoData.countdownData":e,"infoData.countdownText":r,"infoData.buttonText":w.b(n,s)})},computeInfoData(t){var{showProgressInfo:e,showCountdown:a=!0,showStockNum:i,showTitle:o,showSubTitle:s,showPrice:n,showOriginPrice:r,showBuyButton:d,buyButtonType:u,processBarType:l,textAlignType:h,textStyleType:c,layout:p}=t;return{controlled:!0,countdownData:{day:0,hour:0,minute:0,second:0},showCountDown:a,showTitle:o,showSubTitle:s,showStockNum:i,showTimeLimit:e&&!this.computeIsThreeOrSwipe(p),showPrice:n,showOriginPrice:r,showBuyButton:d,buyButtonType:u,processBarType:l,textAlignType:h,textStyleType:c,showTitleTag:!0}},computeIsThreeOrSwipe(t){var e=t||(this.data.itemData||{}).layout;return e===p.g.SWIPE||e===p.g.THREE}}})},z2Cc:function(t,e,a){a.d(e,"a",function(){return i});var i={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/ump-timelimited-discount/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/unicashier/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/unicashier/index.js';	define("packages/async-usecenter/components/showcase/unicashier/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("VCRk",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{VCRk:function(a,e,t){t.r(e);var r=t("GFa9"),d=t("2wjL"),i=t("lZq6"),s=t("GXW/"),c=t("45Dc");Component({options:{addGlobalClass:!0},behaviors:[i.a,s.a],data:{activityDesc:""},attached(){var{qrcodeId:a}=this.data.componentData;c.a({qrcode_id:a}).then(a=>{this.setData({activityDesc:a.desc||""})})},methods:{handleBuyButtonClick(){var{qrcodeId:a}=this.data.componentData,e=this.getBannerId();r.a.navigate({url:d.a.add("/packages/pay/unicashier/index",{qrcode_id:a,banner_id:e})})}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/unicashier/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/video-plugin/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/video-plugin/index.js';	define("packages/async-usecenter/components/showcase/video-plugin/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CPq8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CPq8:function(e,t,r){r.r(t);var a=r("Fcif"),s=r("taYb"),i=r("lZq6"),o=r("GXW/"),g=r("a1Mm");Component({behaviors:[i.a,o.a],attached(){var{componentData:e={}}=this.data,{video:t={},sourceFrom:r=1,customUrl:a="",surfacePlot:i=1,surfacePlotImage:o="",progressBar:d=2,videoChamfer:n=1,pagePadding:h=0}=s.a.toCamelCase(e),{coverUrl:l="",videoId:m=0,videoKdtId:c}=t,p="";p=1===r?Object(g.a)(2===i?o:l,"!730x0.jpg"):Object(g.a)(o,"!730x0.jpg"),this.setData({sourceFrom:r,videoId:m,videoKdtId:c,customUrl:a,coverUrl:p,progressBar:d,videoChamfer:n,pagePadding:h})},methods:{sendStartLogger(){this.startLogger||(this.startLogger=!0,this.ensureAppLogger("logger",{et:"click",ei:"play",en:"开始播放",params:Object(a.a)({banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},sendStopLogger(){this.hasSendStopLogger||(this.hasSendStopLogger=!0,this.ensureAppLogger("logger",{et:"custom",ei:"play_time",en:"播放时长",params:Object(a.a)({time:Math.ceil(this.currentTime),banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},handlePlay(e){var{detail:t}=e;this.sendStartLogger(),this.triggerEvent("play",t)},handlePause(e){var{detail:t}=e;this.sendStopLogger(),this.triggerEvent("pause",t)},handleEnded(e){var{detail:t}=e;this.sendStopLogger(),this.triggerEvent("ended",t)},handleUpdateTime(e){var{detail:t}=e,{detail:{currentTime:r=0}}=t;this.currentTime=r}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/video-plugin/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/white/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/white/index.js';	define("packages/async-usecenter/components/showcase/white/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UDHb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UDHb:function(e,r,t){t.r(r);var s=t("lZq6");Component({behaviors:[s.a],attached(){this.setData({height:+this.properties.componentData.height})}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/white/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/wxvideo-live/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/wxvideo-live/index.js';	define("packages/async-usecenter/components/showcase/wxvideo-live/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Wyjk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Wyjk:function(e,i,t){t.r(i);var n=t("OPDa"),a=t("DXKY"),o=t("1Uvd"),s=t("lZq6"),r=t("t2ZZ"),d=t("y9gU"),c=getApp();Component({behaviors:[s.a],attached(){this.getChannelId().then(()=>{this.initData()}),this.setData({bannerId:this.getBannerId()})},detached(){a.a.off("FeatureAliasLoaded")},properties:{themeColors:{type:Object,value:{}}},data:{finderUserName:"",liveInfo:null,liveNoticeInfo:null,isLiving:!1,hasNotice:!1},ready(){a.a.on("FeatureAliasLoaded",()=>{this.initData()})},methods:{onPullDownRefresh(){this.initData()},initData(){this.initChannelsLiveInfo(),this.initChannelsLiveNoticeInfo()},handleToLive(){c.logger.log({et:"click",ei:"click_contnet",en:"内容点击",params:{status:this.data.liveInfo.status,banner_id:this.data.bannerId,component:"wxvideo_live",type:"click_wxvideo_living"}}),wx.openChannelsLive&&wx.openChannelsLive({feedId:this.data.liveInfo.feedId,nonceId:this.data.liveInfo.nonceId,finderUserName:this.data.finderUserName})},initChannelsLiveInfo(){var{finderUserName:e}=this.data;e&&wx.getChannelsLiveInfo&&wx.getChannelsLiveInfo({finderUserName:e,success:e=>{var{status:i}=e;c.logger.log({et:"view",ei:"component_view",en:"组件曝光",params:{status:i,banner_id:this.data.bannerId,component:"wxvideo_live",type:"view_wxvideo_living",noticeInfo:JSON.stringify(e)}}),this.setData({isLiving:i==r.b.isLiving,liveInfo:e})},fail:function(i){void 0===i&&(i={}),c.logger.log({et:"view",ei:"component_view_fail",en:"视频号组件曝光失败",params:{component:"wxvideo_live",errCode:i.err_code,finderUserName:e,noticeInfo:JSON.stringify(i)}}),d.a.setErrorVideoId({videoId:e})}})},initChannelsLiveNoticeInfo(){var{finderUserName:e}=this.data;r.c.hide!=this.data.componentData.show_reserve&&e&&wx.getChannelsLiveNoticeInfo&&wx.getChannelsLiveNoticeInfo({finderUserName:e,success:e=>{var{status:i}=e;0==i?(this.setData({liveNoticeInfo:e,hasNotice:!0}),c.logger.log({et:"view",ei:"component_view",en:"组件曝光",params:{status:i,banner_id:this.data.bannerId,component:"wxvideo_live",type:"view_wxvideo_reserve",noticeInfo:JSON.stringify(e)}})):this.setData({hasNotice:!1})}})},getChannelId(){return d.a.getWeixinVideoInfo().then(e=>{var{videoChannelId:i=""}=e||{},t=i;this.setData({finderUserName:t})})},getBannerId:()=>n.a.getPageSpmTypeId()+"~cpsShopRecommend.0~0~"+Object(o.a)(8)}})},t2ZZ:function(e,i,t){t.d(i,"b",function(){return n}),t.d(i,"a",function(){return a}),t.d(i,"d",function(){return o}),t.d(i,"c",function(){return s});var n={isLiving:2,isEnd:3},a={straight:1,round:2},o={reserve:6,cancel:7},s={show:"1",hide:"0"}},y9gU:function(e,i,t){var n=t("jA1y");i.a={getWeixinVideoInfo:()=>Object(n.c)({path:"/wscdeco/weapp/WeappAccount/getWeixinVideoInfo.json"}).then(e=>e||{}).catch(()=>{}),subscribe:e=>Object(n.c)({path:"/wscdeco/wxvideo/LiveNotice/subscribe.json",data:e}),cancelSubscribe:e=>Object(n.c)({path:"/wscdeco/wxvideo/LiveNotice/cancelSubscribe.json",data:e,method:"POST"}),queryLiveNotice:e=>Object(n.c)({path:"/wscdeco/wxvideo/LiveNotice/queryLiveNotice.json",data:e}),setErrorVideoId:e=>Object(n.c)({path:"/wscdeco/wxvideo/LiveNotice/setErrorVideoId.json",data:e,method:"POST"})}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/wxvideo-live/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/wxvideo-live/live-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.js';	define("packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w61q",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{t2ZZ:function(e,t,r){r.d(t,"b",function(){return i}),r.d(t,"a",function(){return n}),r.d(t,"d",function(){return a}),r.d(t,"c",function(){return o});var i={isLiving:2,isEnd:3},n={straight:1,round:2},a={reserve:6,cancel:7},o={show:"1",hide:"0"}},w61q:function(e,t,r){r.r(t);var i=r("lZq6"),n=r("t2ZZ");Component({behaviors:[i.a],attached(){},properties:{liveInfo:{type:Object,observer(e){this.setData({bgStyle:"background-image: url('"+e.headUrl+"')",title:e.description||e.nickname+"视频号直播"})}},opt:{type:Object.apply,observer(e){var{page_margin:t,corner_type:r}=e,i=r==n.a.round?"8rpx":"none";this.setData({wrapStyle:"padding: 0 "+t+"px;",itemStyle:"border-radius: "+i})}},isLiving:Boolean},data:{wrapStyle:"",itemStyle:"",bgStyle:"",title:""},methods:{onClick(){this.triggerEvent("item-click")}}})}})); 
 			}); 	require("packages/async-usecenter/components/showcase/wxvideo-live/live-item/index.js");
 		__wxRoute = 'packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.js';	define("packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("egFW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{egFW:function(e,t,i){i.r(t);var r=i("lZq6"),s=i("v6dD"),c=i("y9gU"),o=e=>e.slice(e.length-43),n=i("t2ZZ"),a=getApp();Component({behaviors:[r.a],attached(){c.a.queryLiveNotice({noticeId:o(this.data.liveNoticeInfo.noticeId)}).then(e=>{var{noticeStatus:t}=e;1==t&&this.setData({isReserved:!0,reserveBtnStyle:""})})},properties:{bannerId:{type:String,value:""},liveNoticeInfo:{type:Object,value:{},observer(e){var t=e.startTime+"000",i=new Date(+t),r="";r=i.getDate()===new Date().getDate()?"今天 "+Object(s.b)(i,"hh:mm:ss"):Object(s.b)(i,"M月dd日 hh:mm:ss"),this.setData({description:e.nickname+"视频号直播",startTime:r+" 开播"})}},opt:{type:Object,value:{},observer(e){var{page_margin:t,corner_type:i}=e,r=i==n.a.round?"8rpx":"none";this.setData({wrapStyle:"padding: 0 "+t+"px;",itemStyle:"border-radius: "+r})}},themeColors:{type:Object,value:{},observer(e){var{general:t}=e;this.setData({reserveIconStyle:"color: "+t})}}},data:{isReserved:!1,wrapStyle:"",itemStyle:"",reserveIconStyle:"",reserveBtnStyle:"",description:"",startTime:""},methods:{handleReserve(){wx.reserveChannelsLive&&wx.reserveChannelsLive({noticeId:this.data.liveNoticeInfo.noticeId,success:e=>{var{state:t}=e;a.logger.log({et:"click",ei:"click_contnet",en:"内容点击",params:{state:t,banner_id:this.data.bannerId,component:"wxvideo_live",type:"click_wxvideo_reserve",noticeInfo:JSON.stringify(e)}}),t==n.d.reserve&&c.a.subscribe({noticeId:o(this.data.liveNoticeInfo.noticeId)}).then(()=>{this.setData({isReserved:!0,reserveBtnStyle:""})}),t==n.d.cancel&&c.a.cancelSubscribe({noticeId:o(this.data.liveNoticeInfo.noticeId)}).then(()=>{this.setData({isReserved:!1,reserveBtnStyle:"color: "+this.themeColors.general+";border-color: "+this.themeColors.general})})}})}}})},t2ZZ:function(e,t,i){i.d(t,"b",function(){return r}),i.d(t,"a",function(){return s}),i.d(t,"d",function(){return c}),i.d(t,"c",function(){return o});var r={isLiving:2,isEnd:3},s={straight:1,round:2},c={reserve:6,cancel:7},o={show:"1",hide:"0"}},y9gU:function(e,t,i){var r=i("jA1y");t.a={getWeixinVideoInfo:()=>Object(r.c)({path:"/wscdeco/weapp/WeappAccount/getWeixinVideoInfo.json"}).then(e=>e||{}).catch(()=>{}),subscribe:e=>Object(r.c)({path:"/wscdeco/wxvideo/LiveNotice/subscribe.json",data:e}),cancelSubscribe:e=>Object(r.c)({path:"/wscdeco/wxvideo/LiveNotice/cancelSubscribe.json",data:e,method:"POST"}),queryLiveNotice:e=>Object(r.c)({path:"/wscdeco/wxvideo/LiveNotice/queryLiveNotice.json",data:e}),setErrorVideoId:e=>Object(r.c)({path:"/wscdeco/wxvideo/LiveNotice/setErrorVideoId.json",data:e,method:"POST"})}}})); 
 			}); 	require("packages/async-usecenter/components/showcase/wxvideo-live/reserve-item/index.js");
 		__wxRoute = 'packages/async-usecenter/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-usecenter/index.js';	define("packages/async-usecenter/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Page({}) 
 			}); 	require("packages/async-usecenter/index.js");
 	