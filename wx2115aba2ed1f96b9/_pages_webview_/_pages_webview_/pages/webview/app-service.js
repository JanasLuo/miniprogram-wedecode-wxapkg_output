/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx13:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
function gz$gwx13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_1
__WXML_GLOBAL__.ops_cached.$gwx13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_1
}
function gz$gwx13_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_2)return __WXML_GLOBAL__.ops_cached.$gwx13_2
__WXML_GLOBAL__.ops_cached.$gwx13_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base-page data-v-708838ee'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,' '])
Z([3,'data-v-708838ee'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[7])
Z([3,'6262027e-1'])
Z(z[2])
Z(z[3])
Z([3,'protoco-bar data-v-708838ee vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^doClickProtoco']],[[4],[[5],[[4],[[5],[1,'doClickProtoco']]]]]]]]])
Z([3,'protoco'])
Z([3,'6262027e-2'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[2])
Z(z[5])
Z([3,'6262027e-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_2);return __WXML_GLOBAL__.ops_cached.$gwx13_2
}
function gz$gwx13_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_3)return __WXML_GLOBAL__.ops_cached.$gwx13_3
__WXML_GLOBAL__.ops_cached.$gwx13_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_3);return __WXML_GLOBAL__.ops_cached.$gwx13_3
}
function gz$gwx13_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_4)return __WXML_GLOBAL__.ops_cached.$gwx13_4
__WXML_GLOBAL__.ops_cached.$gwx13_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'url']],[[7],[3,'isShow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_4);return __WXML_GLOBAL__.ops_cached.$gwx13_4
}
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/webview/mid-buynow.wxml','./pages/webview/mid-login.wxml','./pages/webview/webview-unshare.wxml','./pages/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx13_2()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var fE=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'centerText',3,'class',4,'data-event-opts',5,'isSearchBox',6,'isShowBack',7,'vueId',8],[],e,s,gg)
_(xC,fE)
var cF=_mz(z,'protoco',['bind:__l',10,'bind:doClickProtoco',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
var hG=_mz(z,'privacy-confirm',['bind:__l',17,'class',1,'vueId',2],[],e,s,gg)
_(oD,hG)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(r,xC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx13_3()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx13_4()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/webview/mid-buynow.json'] = {"usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/mid-buynow.wxml'] = [$gwx13, './pages/webview/mid-buynow.wxml'];else __wxAppCode__['pages/webview/mid-buynow.wxml'] = $gwx13( './pages/webview/mid-buynow.wxml' );
		__wxAppCode__['pages/webview/mid-login.json'] = {"backgroundColor":"#FFFFFF","usingComponents":{"header-bar":"/components/header/header-bar","protoco":"/components/wx-login-components/login-protoco-new/protoco","atomgit-protoco":"/components/wx-login-components/login-protoco-atomgit/protoco","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/mid-login.wxml'] = [$gwx13, './pages/webview/mid-login.wxml'];else __wxAppCode__['pages/webview/mid-login.wxml'] = $gwx13( './pages/webview/mid-login.wxml' );
		__wxAppCode__['pages/webview/webview-unshare.json'] = {"navigationBarBackgroundColor":"#FFFFFF","navigationStyle":"custom","backgroundColor":"#FFFFFF","usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/webview-unshare.wxml'] = [$gwx13, './pages/webview/webview-unshare.wxml'];else __wxAppCode__['pages/webview/webview-unshare.wxml'] = $gwx13( './pages/webview/webview-unshare.wxml' );
		__wxAppCode__['pages/webview/webview.json'] = {"navigationBarBackgroundColor":"#FFFFFF","navigationStyle":"custom","backgroundColor":"#FFFFFF","usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/webview.wxml'] = [$gwx13, './pages/webview/webview.wxml'];else __wxAppCode__['pages/webview/webview.wxml'] = $gwx13( './pages/webview/webview.wxml' );
	
	__wxRoute = 'pages/webview/mid-login';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/webview/mid-login.js';	define("pages/webview/mid-login.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/webview/mid-login"],{"2eff":function(e,t,o){var n=o("d0d9");o.n(n).a},"461b":function(e,t,o){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=r(o("a34a")),a=r(o("bb40"));function r(e){return e&&e.__esModule?e:{default:e}}function i(e,t,o,n,a,r,i){try{var c=e[r](i),l=c.value}catch(e){return void o(e)}c.done?t(l):Promise.resolve(l).then(n,a)}function c(e){return function(){var t=this,o=arguments;return new Promise((function(n,a){var r=e.apply(t,o);function c(e){i(r,n,a,c,l,"next",e)}function l(e){i(r,n,a,c,l,"throw",e)}c(void 0)}))}}o("e4cc");var l={components:{headerBar:function(){o.e("components/header/header-bar").then(function(){return resolve(o("bb73"))}.bind(null,o)).catch(o.oe)},protoco:function(){o.e("components/wx-login-components/login-protoco-new/protoco").then(function(){return resolve(o("aef6"))}.bind(null,o)).catch(o.oe)},atomgitProtoco:function(){o.e("components/wx-login-components/login-protoco-atomgit/protoco").then(function(){return resolve(o("d76f"))}.bind(null,o)).catch(o.oe)}},data:function(){return{skuId:null,clickType:!1,openSceneVal:199,userClickAtomgitProtoco:!1}},onLoad:function(e){getApp().globalData.sourcePage="/pages/webview/webview?url="+encodeURIComponent(this.url)},onShow:function(){},methods:{atomgitDoClickProtoco:function(e){this.userClickAtomgitProtoco=e},doClickProtoco:function(e){this.clickType=e,this.clickType&&this.$csdn.report(this.$reportEventList.wxLoginModalProtocolClick,{a_csdn_getuser_popup_modal_run_way:this.openSceneVal},this)},alertFail:function(){this.$csdn.showToast("请阅读并勾选同意《服务条款》和《隐私协议》"),this.reportClick(2)},backPage:function(){e.hideLoading(),this.reLoadUrl()},jumpToH5:function(t){console.log("-----------------"),e.navigateTo({url:"/pages/webview/webview-unshare?isProtocol=true&url="+t})},notDoLogin:function(){this.reLoadUrl(),this.$csdn.report(this.$reportEventList.wxLoginModalCancelClick,{a_csdn_getuser_popup_modal_run_way:this.openSceneVal},this)},getPhoneNumberMethod:function(t){var o=this;return c(n.default.mark((function r(){var i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t&&t.detail&&(t.detail.encryptedData||t.detail.code)){n.next=7;break}return t&&t.detail&&1400001===t.detail.errno&&o.$csdn.showToast("授权失败，请联系管理员！"),console.log("autuLoginPoP-------------",getApp().globalData.autuLoginPoP),o.$csdn.report(o.$reportEventList.mCsdnLoginFail,{a_csdn_login_pop_env:getApp().globalData.autuLoginPoP,a_csdn_getuser_getphone_err_msg:t&&t.detail&&t.detail.errMsg?t.detail.errMsg+"":"--",a_csdn_getuser_getphone_err_code:t&&t.detail&&t.detail.errno?t.detail.errno:0},o),o.$csdn.report(o.$reportEventList.wxLoginModalGetPhoneFail,{a_csdn_login_pop_env:getApp().globalData.autuLoginPoP,a_csdn_getuser_getphone_err_msg:t&&t.detail&&t.detail.errMsg?t.detail.errMsg+"":"--",a_csdn_getuser_getphone_err_code:t&&t.detail&&t.detail.errno?t.detail.errno:0},o),e.hideLoading(),n.abrupt("return");case 7:try{o.$csdn.report(o.$reportEventList.getPhoneSuccess,{a_csdn_operate:1,a_csdn_login_way:7,a_csdn_register_way:0},o)}catch(e){console.log(e)}if(o.loginLoading(),getApp().globalData.passportBusinessParam={spm:o.$biPageSPM["/pages/webview/mid-login"]+o.$reportEventList.mCsdnLoginClick.bi},getApp().globalData.userDoLogout&&(!getApp().globalData.userDoLogout||t.detail.code)){n.next=19;break}return n.next=13,a.default.applyLogin(o);case 13:if(i=n.sent,console.log("autologinResult-----------",i),"0"!=i.code||!i.data||!i.data.loginInfo){n.next=19;break}return e.hideLoading(),o.reLoadUrl(),n.abrupt("return");case 19:getApp().globalData.phoneEncryptedData=t.detail.encryptedData,getApp().globalData.phoneEncryptedIv=t.detail.iv,getApp().globalData.phoneEncryptedCode=t.detail.code,o.submitLogin();case 23:case"end":return n.stop()}}),r)})))()},submitLogin:function(t){var o=this;return c(n.default.mark((function t(){var r,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.submitLogin(o);case 2:r=t.sent,e.hideLoading(),console.log(" wx submitLoginResult:"+JSON.stringify(r)),"0"===r.code?o.reLoadUrl():(i="网络波动，请重试",r&&(r.message||r.msg?i=r.message||r.msg:r.data&&r.data.message&&(i=r.data.message)),e.showToast({icon:"none",duration:2e3,title:i}));case 6:case"end":return t.stop()}}),t)})))()},reLoadUrl:function(){var t=(new Date).getTime(),o="";getApp().globalData.username&&getApp().globalData.loginUserToken&&(o="&UserName="+getApp().globalData.username+"&UserToken="+getApp().globalData.loginUserToken);var n=getApp().globalData.webviewUrl;console.log("url----------",n),n?(-1==n.indexOf("UserName")&&(n=-1!=n.indexOf("?")?n+"&t="+t+o:n+"?t="+t+o),e.redirectTo({url:"/pages/webview/webview?isProtocol=true&url="+encodeURIComponent(n)})):this.$csdn.back()},loginLoading:function(){e.showLoading({title:"登录中"})},reportClick:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;this.$csdn.report(this.$reportEventList.mCsdnLoginClick,{a_csdn_login_pop_env:1},this),this.$csdn.report(this.$reportEventList.wxLoginModalLoginClick,{a_csdn_getuser_popup_modal_run_way:this.openSceneVal,clickPhoneBtnScene:e},this)}}};t.default=l}).call(this,o("543d").default)},"4b8a":function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return a})),o.d(t,"a",(function(){}));var n=function(){this.$createElement;this._self._c},a=[]},"77b5":function(e,t,o){o.r(t);var n=o("461b"),a=o.n(n);for(var r in n)"default"!==r&&function(e){o.d(t,e,(function(){return n[e]}))}(r);t.default=a.a},bf1c:function(e,t,o){o.r(t);var n=o("4b8a"),a=o("77b5");for(var r in a)"default"!==r&&function(e){o.d(t,e,(function(){return a[e]}))}(r);o("2eff");var i=o("f0c5"),c=Object(i.a)(a.default,n.b,n.c,!1,null,"708838ee",null,!1,n.a,void 0);t.default=c.exports},d0d9:function(e,t,o){},e6e5:function(e,t,o){(function(e){o("b7d0"),n(o("66fd"));var t=n(o("bf1c"));function n(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=o,e(t.default)}).call(this,o("543d").createPage)}},[["e6e5","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/webview/mid-login.js");
 		__wxRoute = 'pages/webview/webview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/webview/webview.js';	define("pages/webview/webview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/webview/webview"],{"053d":function(e,t,n){var l=n("bc54");n.n(l).a},"16f5":function(e,t,n){n.d(t,"b",(function(){return l})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var l=function(){this.$createElement;this._self._c},o=[]},"4c12":function(e,t,n){(function(e){n("b7d0"),l(n("66fd"));var t=l(n("6b75"));function l(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=n,e(t.default)}).call(this,n("543d").createPage)},5648:function(e,t,n){n.r(t);var l=n("5685"),o=n.n(l);for(var i in l)"default"!==i&&function(e){n.d(t,e,(function(){return l[e]}))}(i);t.default=o.a},5685:function(e,t,n){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,n("e4cc");var l=function(e){return e&&e.__esModule?e:{default:e}}(n("3d87"));function o(e,t){var n;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(n=i(e))||t&&e&&"number"==typeof e.length){n&&(e=n);var l=0,o=function(){};return{s:o,n:function(){return l>=e.length?{done:!0}:{done:!1,value:e[l++]}},e:function(e){throw e},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,r=!0,s=!1;return{s:function(){n=e[Symbol.iterator]()},n:function(){var e=n.next();return r=e.done,e},e:function(e){s=!0,a=e},f:function(){try{r||null==n.return||n.return()}finally{if(s)throw a}}}}function i(e,t){if(e){if("string"==typeof e)return a(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?a(e,t):void 0}}function a(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,l=new Array(t);n<t;n++)l[n]=e[n];return l}var r={components:{},props:{},data:function(){return{url:null,loginStatus:null,tempUrl:null,isProtocol:!1,isShow:!1,title:null}},onShareAppMessage:function(e){return{title:this.title,path:"/pages/webview/webview?url="+encodeURIComponent(getApp().globalData.webviewUrl)}},onLoad:function(t){console.log("webview onload:",t);var n=(new Date).getTime();if(t&&t.channel)this.channel=t.channel;else if(t&&t.url)this.url=decodeURIComponent(t.url);else{if(!getApp().globalData.webviewUrl){e.showToast({title:"问卷编号缺失，请联系管理员！",icon:"none",duration:2e3});var l=this;return void setTimeout((function(){l.$csdn.back()}),1800)}this.url=decodeURIComponent(getApp().globalData.webviewUrl)}if(this.url&&-1==this.url.indexOf("&t=")&&-1==this.url.indexOf("?t=")&&(-1!=this.url.indexOf("?")?this.url=this.url+"&t="+n:this.url=this.url+"?t="+n),t&&t.isProtocol&&(this.isShow=!0),setTimeout((function(){e.hideLoading()}),5e3),this.url&&-1!=this.url.indexOf("marketing.csdn.net/questions")&&this.getQuestionTitleMethod(),this.channel&&getApp().globalData.userLoginStatus&&getApp().globalData.username&&getApp().globalData.loginUserToken){var i="&UserName="+getApp().globalData.username+"&UserToken="+getApp().globalData.loginUserToken;this.getQuestionByChannel(i)}if(console.log("webview onload: share :",getApp().globalData.userLoginStatus,this.url,t.isProtocol),getApp().globalData.userLoginStatus&&this.url&&!t.isProtocol){if(getApp().globalData.communityWebviewAllowUrl){var a,r=!1,s=o(getApp().globalData.communityWebviewAllowUrl);try{for(s.s();!(a=s.n()).done;){var u=a.value;if(-1!=this.url.indexOf(u)){r=!0;break}}}catch(e){s.e(e)}finally{s.f()}r&&(getApp().globalData.webviewUrl=this.url)}var g="";if(getApp().globalData.username&&getApp().globalData.loginUserToken&&-1==this.url.indexOf("UserName")&&(g="UserName="+getApp().globalData.username+"&UserToken="+getApp().globalData.loginUserToken),-1==this.url.indexOf("&t=")&&-1==this.url.indexOf("?t=")){var c=(new Date).getTime();-1!=this.url.indexOf("?")?this.url=this.url+"&t="+c:this.url=this.url+"?t="+c}this.url=this.url+(-1==this.url.indexOf("?")?"?":"&")+g,this.isShow=!0}getApp().globalData.userDoLogout&&this.autoLoginFail(),console.log("webview onload finish: share :",getApp().globalData.userLoginStatus,this.url,t.isProtocol)},onShow:function(){getApp().globalData.webviewPaySuccess&&(e.redirectTo({url:"/pages/webview/webview"}),getApp().globalData.webviewPaySuccess=null)},methods:{loadVipConfigInfoSuccess:function(){!getApp().globalData.webviewUrl&&getApp().globalData.autoLoginRunFinishTag&&(getApp().globalData.userLoginStatus?this.autoLoginSuccess():this.autoLoginFail())},autoLoginFail:function(){if(console.log("autoLoginFail run ",getApp().globalData.communityWebviewAllowUrl),this.url&&getApp().globalData.communityWebviewAllowUrl){var e,t=!1,n=o(getApp().globalData.communityWebviewAllowUrl);try{for(n.s();!(e=n.n()).done;){var l=e.value;if(console.log("allowUrl ",l,this.url.indexOf(l)),-1!=this.url.indexOf(l)){t=!0;break}}}catch(e){n.e(e)}finally{n.f()}t&&(getApp().globalData.webviewUrl=this.url)}this.channel&&this.getQuestionByChannel(),this.isShow=!0},autoLoginSuccess:function(){console.log("autoLoginSuccess run ",getApp().globalData.communityWebviewAllowUrl);var t="UserName="+getApp().globalData.username+"&UserToken="+getApp().globalData.loginUserToken;if(this.url){if(getApp().globalData.communityWebviewAllowUrl){var n,l=!1,i=o(getApp().globalData.communityWebviewAllowUrl);try{for(i.s();!(n=i.n()).done;){var a=n.value;if(-1!=this.url.indexOf(a)){l=!0;break}}}catch(e){i.e(e)}finally{i.f()}l&&(getApp().globalData.webviewUrl=this.url)}var r=(new Date).getTime();-1==this.url.indexOf("&t=")&&-1==this.url.indexOf("?t=")&&(-1!=this.url.indexOf("?")?this.url=this.url+"&t="+r:this.url=this.url+"?t="+r),this.url=this.url+(-1==this.url.indexOf("?")?"?":"&")+t}else this.channel&&this.getQuestionByChannel(t);this.isShow=!0,e.hideLoading()},dealUrlParam:function(){var e="";if(getApp().globalData.username&&(e="UserName="+getApp().globalData.username+"&UserToken="+getApp().globalData.loginUserToken),this.url){if(getApp().globalData.communityWebviewAllowUrl){var t,n=!1,l=o(getApp().globalData.communityWebviewAllowUrl);try{for(l.s();!(t=l.n()).done;){var i=t.value;if(-1!=this.url.indexOf(i)){n=!0;break}}}catch(e){l.e(e)}finally{l.f()}n&&(getApp().globalData.webviewUrl=this.url)}if(-1==this.url.indexOf("&t=")&&-1==this.url.indexOf("?t=")){var a=(new Date).getTime();-1!=this.url.indexOf("?")?this.url=this.url+"&t="+a:this.url=this.url+"?t="+a}this.url=this.url+(e&&-1!=this.url.indexOf("?")?"&":"?")+e}},getQuestionByChannel:function(t){var n=this;this.channel&&(console.log("getQuestionByChannel run:",t),l.default.getQuestionByChannel({data:{channel:this.channel},header:{}}).then((function(l){if(console.log("getQuestionByChannel:",l),null!=l&&200===l.code&&l.data)if(l.data.openUrl){var o=l.data.openUrl;getApp().globalData.webviewUrl=l.data.openUrl,console.log("getQuestionByChannel openUrl",o);var i=(new Date).getTime();-1==o.indexOf("&t=")&&-1==o.indexOf("?t=")&&(o=-1!=o.indexOf("?")?o+"&t="+i:o+"?t="+i),console.log("getQuestionByChannel openUrl getTime",o),o+=t||"",console.log("getQuestionByChannel openUrl loginUserString",o),n.url=o,n.getQuestionTitleMethod(),n.isShow=!0}else{e.showToast({title:"渠道不存在，请联系管理员！",icon:"none",duration:2e3});var a=n;setTimeout((function(){a.$csdn.back()}),1800)}else{e.showToast({title:null==l||void 0===l.message||null===l.message||""===l.message?"网络波动，请重试":l.msg,duration:1500,icon:"none"});var r=n;setTimeout((function(){r.$csdn.back()}),1300)}})).catch((function(e){console.log("err========"),console.log(e)})))},getQuestionTitleMethod:function(){var e=this;if(this.url&&-1!=this.url.indexOf("marketing.csdn.net/questions")){console.log("getQuestionTitleMethod run:",this.url);var t=this.url.split("?")[0].split("/");l.default.getQuestionTitle({data:{t:(new Date).getTime()},header:{},questionId:t[t.length-1]}).then((function(t){if(t){var n=JSON.parse(t.config);e.title=n.title?n.title:n.questionnaireName?n.questionnaireName:null}console.log(t)})).catch((function(e){console.log("err========"),console.log(e)}))}},receivedMessage:function(e){console.log("receivedMessage=>",e)},loadSuccess:function(t){e.hideLoading(),console.log(t)},loadError:function(t){e.hideLoading(),console.log(t)}}};t.default=r}).call(this,n("543d").default)},"66db":function(e,t,n){var l=n("fff7");n.n(l).a},"6b75":function(e,t,n){n.r(t);var l=n("16f5"),o=n("5648");for(var i in o)"default"!==i&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n("66db"),n("053d");var a=n("f0c5"),r=Object(a.a)(o.default,l.b,l.c,!1,null,"3ae4c849",null,!1,l.a,void 0);t.default=r.exports},bc54:function(e,t,n){},fff7:function(e,t,n){}},[["4c12","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/webview/webview.js");
 		__wxRoute = 'pages/webview/mid-buynow';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/webview/mid-buynow.js';	define("pages/webview/mid-buynow.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/webview/mid-buynow"],{1700:function(n,t,u){(function(n){u("b7d0"),e(u("66fd"));var t=e(u("31b1"));function e(n){return n&&n.__esModule?n:{default:n}}wx.__webpack_require_UNI_MP_PLUGIN__=u,n(t.default)}).call(this,u("543d").createPage)},2675:function(n,t,u){(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,u("e4cc");var e=u("32f2"),o={data:function(){return{skuId:null,utmSourceExtObj:{}}},onLoad:function(t){if(n.showLoading({title:"支付处理中"}),console.log("mid-buynow=> onload ",t),t&&t.skuId&&(this.skuId=t.skuId),t)for(var u=0,e=Object.keys(t);u<e.length;u++){var o=e[u];(0==o.indexOf("utm")||"spm"==o)&&(this.utmSourceExtObj[o]=t[o])}this.skuId||this.$csdn.back(),this.runBuyNow()},onShow:function(){},methods:{runBuyNow:function(){var n="/pages/webview/webview?url="+encodeURIComponent(getApp().globalData.webviewUrl);(0,e.buyNow)(this.skuId,1,"","",2,null,!0,!0,this.utmSourceExtObj,n)}}};t.default=o}).call(this,u("543d").default)},"31b1":function(n,t,u){u.r(t);var e=u("bb10"),o=u("d5b5");for(var i in o)"default"!==i&&function(n){u.d(t,n,(function(){return o[n]}))}(i);var a=u("f0c5"),c=Object(a.a)(o.default,e.b,e.c,!1,null,null,null,!1,e.a,void 0);t.default=c.exports},bb10:function(n,t,u){u.d(t,"b",(function(){return e})),u.d(t,"c",(function(){return o})),u.d(t,"a",(function(){}));var e=function(){this.$createElement;this._self._c},o=[]},d5b5:function(n,t,u){u.r(t);var e=u("2675"),o=u.n(e);for(var i in e)"default"!==i&&function(n){u.d(t,n,(function(){return e[n]}))}(i);t.default=o.a}},[["1700","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/webview/mid-buynow.js");
 		__wxRoute = 'pages/webview/webview-unshare';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/webview/webview-unshare.js';	define("pages/webview/webview-unshare.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/webview/webview-unshare"],{"0f90":function(n,t,e){e.r(t);var u=e("b1e3"),o=e("582d");for(var a in o)"default"!==a&&function(n){e.d(t,n,(function(){return o[n]}))}(a);var r=e("f0c5"),i=Object(r.a)(o.default,u.b,u.c,!1,null,null,null,!1,u.a,void 0);t.default=i.exports},"20d6":function(n,t,e){(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={data:function(){return{url:null}},onLoad:function(t){if(t&&t.url&&(this.url=decodeURIComponent(t.url)),!this.url){n.showToast({title:"缺少关键性参数，请联系管理员",icon:"none",duration:2e3});var e=this;setTimeout((function(){e.$csdn.back()}),1800)}}};t.default=e}).call(this,e("543d").default)},"582d":function(n,t,e){e.r(t);var u=e("20d6"),o=e.n(u);for(var a in u)"default"!==a&&function(n){e.d(t,n,(function(){return u[n]}))}(a);t.default=o.a},"910f":function(n,t,e){(function(n){e("b7d0"),u(e("66fd"));var t=u(e("0f90"));function u(n){return n&&n.__esModule?n:{default:n}}wx.__webpack_require_UNI_MP_PLUGIN__=e,n(t.default)}).call(this,e("543d").createPage)},b1e3:function(n,t,e){e.d(t,"b",(function(){return u})),e.d(t,"c",(function(){return o})),e.d(t,"a",(function(){}));var u=function(){this.$createElement;this._self._c},o=[]}},[["910f","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/webview/webview-unshare.js");
 	