/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx68=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx68:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx68 || [];
function gz$gwx68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_1)return __WXML_GLOBAL__.ops_cached.$gwx68_1
__WXML_GLOBAL__.ops_cached.$gwx68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'t-empty '],[[7],[3,'customClass']]])
Z([3,'image'])
Z([[7],[3,'imageUrl']])
Z([3,'description'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_1);return __WXML_GLOBAL__.ops_cached.$gwx68_1
}
function gz$gwx68_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_2)return __WXML_GLOBAL__.ops_cached.$gwx68_2
__WXML_GLOBAL__.ops_cached.$gwx68_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'t-number-keyboard__background'])
Z([[8],'close',[[8],'en',[1,'onBlur']]])
Z([[2,'?:'],[[7],[3,'transition']],[1,300],[1,0]])
Z([[7],[3,'overlay']])
Z([3,'opacity: 0;'])
Z([3,'bottom'])
Z([[2,'||'],[[7],[3,'title']],[[7],[3,'showClose']]])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'t-number-keyboard'])
Z(z[8])
Z([3,'t-number-keyboard__header'])
Z([[7],[3,'title']])
Z([[7],[3,'showClose']])
Z([3,'t-number-keyboard__body'])
Z([3,'key'])
Z([[7],[3,'keys']])
Z([3,'text'])
Z(z[0])
Z(z[1])
Z([a,[3,'t-number-keyboard__key '],[[6],[[7],[3,'classes']],[3,'key']]])
Z([[6],[[7],[3,'key']],[3,'color']])
Z([[8],'press',[[8],'en',[1,'onPress']]])
Z([[6],[[7],[3,'key']],[3,'text']])
Z([[6],[[7],[3,'key']],[3,'type']])
Z([[6],[[7],[3,'key']],[3,'wider']])
Z([[2,'==='],[[7],[3,'theme']],[1,'custom']])
Z([3,'t-number-keyboard__sidebar'])
Z([[7],[3,'showDeleteKey']])
Z(z[0])
Z(z[1])
Z([a,z[23][1],z[23][2]])
Z(z[25])
Z([1,true])
Z([[7],[3,'deleteButtonText']])
Z([3,'delete'])
Z(z[0])
Z(z[1])
Z([a,z[23][1],z[23][2]])
Z([3,'blue'])
Z([[7],[3,'closeButtonStyle']])
Z(z[25])
Z(z[36])
Z([[7],[3,'closeButtonLoading']])
Z([[7],[3,'closeButtonText']])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_2);return __WXML_GLOBAL__.ops_cached.$gwx68_2
}
function gz$gwx68_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_3)return __WXML_GLOBAL__.ops_cached.$gwx68_3
__WXML_GLOBAL__.ops_cached.$gwx68_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([a,[3,'t-key '],[[6],[[7],[3,'classes']],[3,'key']]])
Z([[7],[3,'customStyle']])
Z([[7],[3,'loading']])
Z([3,'_tic'])
Z([3,'t-key__loading-icon'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'delete']],[[2,'!'],[[7],[3,'text']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'extra']],[[2,'!'],[[7],[3,'text']]]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx68_3);return __WXML_GLOBAL__.ops_cached.$gwx68_3
}
function gz$gwx68_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_4)return __WXML_GLOBAL__.ops_cached.$gwx68_4
__WXML_GLOBAL__.ops_cached.$gwx68_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'t-tree-select__content'])
Z([1,true])
Z([3,'content'])
Z([3,'item'])
Z([[7],[3,'subItems']])
Z([3,'id'])
Z([3,'_p'])
Z([a,[3,'t-ellipsis t-hairline--bottom t-tree-select__item '],[[7],[3,'contentItemClass']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[[6],[[7],[3,'styles']],[3,'contentActive']],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'styles']],[3,'contentDisabled']],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'active']])
Z([3,'_tic'])
Z([3,'t-tree-select__selected'])
Z([3,'checked'])
Z([3,'16px'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_4);return __WXML_GLOBAL__.ops_cached.$gwx68_4
}
function gz$gwx68_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_5)return __WXML_GLOBAL__.ops_cached.$gwx68_5
__WXML_GLOBAL__.ops_cached.$gwx68_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'t-uploader__wrapper'])
Z([3,'_tic'])
Z([[7],[3,'previewImage']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'lists']])
Z(z[3])
Z([3,'_p'])
Z([3,'t-uploader__preview'])
Z([[8],'tap',[[9],[[8],'en',[1,'onClickPreview']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z([[6],[[7],[3,'item']],[3,'isImage']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']]])
Z([3,'t-uploader__mask'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']])
Z(z[1])
Z([3,'t-uploader__mask-icon'])
Z([3,'close'])
Z(z[1])
Z([3,'t-uploader__loading'])
Z([[6],[[7],[3,'item']],[3,'message']])
Z([[2,'&&'],[[7],[3,'deletable']],[[6],[[7],[3,'item']],[3,'deletable']]])
Z(z[7])
Z([3,'t-uploader__preview-delete'])
Z([[8],'tap',[[9],[[8],'en',[1,'deleteItem']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[1])
Z([3,'t-uploader__preview-delete-icon'])
Z([3,'cross'])
Z(z[1])
Z([[7],[3,'isInCount']])
Z(z[7])
Z([a,[3,'t-uploader__slot '],[[7],[3,'slotClass']]])
Z([[8],'tap',[[8],'en',[1,'startUpload']]])
Z([[7],[3,'showUpload']])
Z(z[7])
Z([a,[1,'t-uploader__upload'],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'t-uploader__upload--disabled'],[1,'']]])
Z(z[31])
Z([[7],[3,'previewStyle']])
Z(z[1])
Z([3,'t-uploader__upload-icon'])
Z([[7],[3,'uploadIcon']])
Z([[7],[3,'uploadText']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_5);return __WXML_GLOBAL__.ops_cached.$gwx68_5
}
function gz$gwx68_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_6)return __WXML_GLOBAL__.ops_cached.$gwx68_6
__WXML_GLOBAL__.ops_cached.$gwx68_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,false])
Z([1,true])
Z([[9],[[8],'beforeEnter',[[8],'en',[1,'init']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z([[2,'?:'],[[7],[3,'overlay']],[1,''],[1,'opacity: 0']])
Z([3,'bottom'])
Z(z[4])
Z(z[4])
Z([[7],[3,'show']])
Z([3,'ctc-captcha-pad__content'])
Z([[2,'<'],[[6],[[7],[3,'captcha']],[3,'length']],[1,6]])
Z(z[0])
Z(z[1])
Z(z[4])
Z([3,'ctc-captcha-pad__confirm'])
Z([[7],[3,'themeColor']])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'submit']],[[7],[3,'captcha']]]]]]])
Z(z[12])
Z(z[4])
Z([3,'danger'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'delete',[[8],'en',[1,'onDelete']]]])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx68_6);return __WXML_GLOBAL__.ops_cached.$gwx68_6
}
function gz$gwx68_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_7)return __WXML_GLOBAL__.ops_cached.$gwx68_7
__WXML_GLOBAL__.ops_cached.$gwx68_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'ctc-offline-pay-form'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'ctc-offline-pay-form_container'])
Z([3,'image'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'afterRead',[[8],'en',[1,'onAfterRead']]],[[8],'delete',[[8],'en',[1,'deleteImg']]]])
Z([[7],[3,'fileList']])
Z([1,1])
Z(z[3])
Z(z[3])
Z([3,'plus'])
Z(z[0])
Z(z[1])
Z(z[3])
Z([[7],[3,'themeColor']])
Z([[8],'tap',[[8],'en',[1,'confirm']]])
Z([[7],[3,'confirmButtonDisabled']])
Z(z[3])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_7);return __WXML_GLOBAL__.ops_cached.$gwx68_7
}
function gz$gwx68_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_8)return __WXML_GLOBAL__.ops_cached.$gwx68_8
__WXML_GLOBAL__.ops_cached.$gwx68_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAgreement']])
Z([3,'_p'])
Z([3,'fj-agree'])
Z([[8],'tap',[[8],'en',[1,'onChange']]])
Z([3,'_tic'])
Z([3,'fj-agree__check-content'])
Z([3,'18px'])
Z([[7],[3,'checked']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_8);return __WXML_GLOBAL__.ops_cached.$gwx68_8
}
function gz$gwx68_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_9)return __WXML_GLOBAL__.ops_cached.$gwx68_9
__WXML_GLOBAL__.ops_cached.$gwx68_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_9);return __WXML_GLOBAL__.ops_cached.$gwx68_9
}
function gz$gwx68_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_10)return __WXML_GLOBAL__.ops_cached.$gwx68_10
__WXML_GLOBAL__.ops_cached.$gwx68_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'customerAttributesView']])
Z(z[0])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'STRING']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'attributeId']],[[6],[[7],[3,'DATA_ATTRIBUTE_ID_TYEP']],[3,'MOBILE']]]])
Z([3,'_tic'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'STRING']]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'attributeId']],[[6],[[7],[3,'DATA_ATTRIBUTE_ID_TYEP']],[3,'MOBILE']]]])
Z(z[5])
Z([3,'_p'])
Z([[8],'onChange',[[8],'en',[1,'handleChangeCustomerAttribute']]])
Z([3,'text'])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'NUMBER']]])
Z(z[5])
Z(z[9])
Z(z[10])
Z([3,'number'])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'DATE']]])
Z(z[5])
Z(z[9])
Z(z[9])
Z([[9],[[8],'onChange',[[8],'en',[1,'handleChangeCustomerAttribute']]],[[8],'withSwitchOtherPopup',[[8],'en',[1,'withSwitchOtherPopup']]]])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'REGION']]])
Z(z[5])
Z(z[9])
Z(z[9])
Z(z[23])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'GENDER']]])
Z(z[5])
Z(z[9])
Z(z[9])
Z(z[23])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'AVATAR']]])
Z(z[5])
Z(z[9])
Z(z[10])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'SINGLE_SELECT']]])
Z(z[5])
Z(z[9])
Z(z[9])
Z(z[23])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dataType']],[[6],[[7],[3,'DATA_ATTRIBUTE_DATA_TYEP']],[3,'MULTIPLE_SELECT']]])
Z(z[5])
Z(z[9])
Z(z[9])
Z(z[23])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx68_10);return __WXML_GLOBAL__.ops_cached.$gwx68_10
}
function gz$gwx68_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_11)return __WXML_GLOBAL__.ops_cached.$gwx68_11
__WXML_GLOBAL__.ops_cached.$gwx68_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'fj-submit-btn'])
Z([[8],'tap',[[8],'en',[1,'handleSubmit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_11);return __WXML_GLOBAL__.ops_cached.$gwx68_11
}
function gz$gwx68_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_12)return __WXML_GLOBAL__.ops_cached.$gwx68_12
__WXML_GLOBAL__.ops_cached.$gwx68_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'afterRead',[[8],'en',[1,'afterRead']]])
Z([[7],[3,'fileList']])
Z([1,1])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx68_12);return __WXML_GLOBAL__.ops_cached.$gwx68_12
}
function gz$gwx68_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_13)return __WXML_GLOBAL__.ops_cached.$gwx68_13
__WXML_GLOBAL__.ops_cached.$gwx68_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'bottom'])
Z([[7],[3,'showCalendar']])
Z([1,7011])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[9],[[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'confirm',[[8],'en',[1,'handleConfirm']]]],[[8],'cancel',[[8],'en',[1,'handleClose']]]])
Z([[7],[3,'formatter']])
Z([[7],[3,'maxDate']])
Z([[7],[3,'minDate']])
Z([3,'date'])
Z([[7],[3,'currentDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_13);return __WXML_GLOBAL__.ops_cached.$gwx68_13
}
function gz$gwx68_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_14)return __WXML_GLOBAL__.ops_cached.$gwx68_14
__WXML_GLOBAL__.ops_cached.$gwx68_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'actions']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z([3,'取消'])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'select',[[8],'en',[1,'onSelect']]]],[[8],'cancel',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'show']])
Z([1,7011])
})(__WXML_GLOBAL__.ops_cached.$gwx68_14);return __WXML_GLOBAL__.ops_cached.$gwx68_14
}
function gz$gwx68_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_15)return __WXML_GLOBAL__.ops_cached.$gwx68_15
__WXML_GLOBAL__.ops_cached.$gwx68_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z(z[0])
Z([3,'de-input__field'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([3,'de-input__input'])
Z([[7],[3,'fieldPlaceHolder']])
Z([[2,'||'],[[7],[3,'inputType']],[1,'text']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_15);return __WXML_GLOBAL__.ops_cached.$gwx68_15
}
function gz$gwx68_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_16)return __WXML_GLOBAL__.ops_cached.$gwx68_16
__WXML_GLOBAL__.ops_cached.$gwx68_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_16);return __WXML_GLOBAL__.ops_cached.$gwx68_16
}
function gz$gwx68_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_17)return __WXML_GLOBAL__.ops_cached.$gwx68_17
__WXML_GLOBAL__.ops_cached.$gwx68_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([1,7011])
Z(z[0])
Z([3,'de-multi-sel-act__content-group'])
Z([3,'selectItem'])
Z([[7],[3,'sysValues']])
Z([3,'value'])
Z(z[0])
Z(z[1])
Z([[8],'tap',[[9],[[8],'en',[1,'handleClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'selectItem']],[3,'id']]]]]]])
Z([[6],[[7],[3,'selectItem']],[3,'value']])
Z([3,'de-multi-sel-act__content-value'])
Z(z[0])
Z([3,'de-multi-sel-act__content-checkbox'])
Z([[2,'==='],[[6],[[7],[3,'selectItem']],[3,'select']],[1,'1']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_17);return __WXML_GLOBAL__.ops_cached.$gwx68_17
}
function gz$gwx68_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_18)return __WXML_GLOBAL__.ops_cached.$gwx68_18
__WXML_GLOBAL__.ops_cached.$gwx68_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'bottom'])
Z([[7],[3,'showRegionSelector']])
Z([1,7011])
Z([[7],[3,'regionInfo']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'confirm',[[8],'en',[1,'handleConfirm']]],[[8],'cancel',[[8],'en',[1,'handleClose']]]])
Z([[7],[3,'areaValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_18);return __WXML_GLOBAL__.ops_cached.$gwx68_18
}
function gz$gwx68_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_19)return __WXML_GLOBAL__.ops_cached.$gwx68_19
__WXML_GLOBAL__.ops_cached.$gwx68_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([1,7011])
Z(z[0])
Z([3,'de-single-sel-act__content-group'])
Z([3,'selectItem'])
Z([[6],[[7],[3,'item']],[3,'sysValues']])
Z([3,'value'])
Z(z[0])
Z(z[1])
Z([[8],'tap',[[9],[[8],'en',[1,'handleClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'selectItem']],[3,'id']]]]]]])
Z([[6],[[7],[3,'selectItem']],[3,'value']])
Z([3,'de-single-sel-act__content-value'])
Z([[2,'==='],[[7],[3,'currentValue']],[[6],[[7],[3,'selectItem']],[3,'id']]])
Z(z[0])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_19);return __WXML_GLOBAL__.ops_cached.$gwx68_19
}
function gz$gwx68_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_20)return __WXML_GLOBAL__.ops_cached.$gwx68_20
__WXML_GLOBAL__.ops_cached.$gwx68_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,true])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'touchmove',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]]])
Z([3,'bottom'])
Z([[7],[3,'popupShow']])
Z([1,5001])
Z([3,'fast-join-container'])
Z([3,'header'])
Z(z[0])
Z([[7],[3,'fastJoinHeaderInfo']])
Z([[7],[3,'shopInfo']])
Z([[7],[3,'attributeInfo']])
Z(z[0])
Z([3,'infoBlock'])
Z(z[0])
Z([3,'agreementBlock'])
Z(z[0])
Z(z[1])
Z([[8],'onSubmit',[[8],'en',[1,'handleSubmit']]])
Z(z[0])
Z([3,'joinNotice'])
Z(z[0])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_20);return __WXML_GLOBAL__.ops_cached.$gwx68_20
}
function gz$gwx68_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_21)return __WXML_GLOBAL__.ops_cached.$gwx68_21
__WXML_GLOBAL__.ops_cached.$gwx68_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jfc'])
Z([[7],[3,'needCompleteRegistrationInfo']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'needCompleteRegistrationInfo']]],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'LevelMode']],[3,'GROWTH']]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'missionList']])
Z(z[3])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'mi__btn'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGrowthClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'urlParams']]]]]]])
Z([3,'mini'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'needCompleteRegistrationInfo']]],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'LevelMode']],[3,'CONSUME']]]])
Z([3,'jfc-info'])
Z([[6],[[7],[3,'consumeTextObject']],[3,'isOnceConsume']])
Z([[2,'!'],[[6],[[7],[3,'consumeTextObject']],[3,'isOnceConsume']]])
Z([3,'text-info'])
Z([[6],[[7],[3,'consumeTextObject']],[3,'price']])
Z([[6],[[7],[3,'consumeTextObject']],[3,'times']])
Z(z[7])
Z(z[8])
Z([3,'goto__btn'])
Z([[8],'tap',[[8],'en',[1,'handleConsumeClick']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'needCompleteRegistrationInfo']]],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'LevelMode']],[3,'STORE']]]])
Z(z[7])
Z(z[8])
Z(z[21])
Z([[8],'tap',[[8],'en',[1,'handleStoreClick']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_21);return __WXML_GLOBAL__.ops_cached.$gwx68_21
}
function gz$gwx68_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_22)return __WXML_GLOBAL__.ops_cached.$gwx68_22
__WXML_GLOBAL__.ops_cached.$gwx68_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jsc'])
Z([3,'jsc__benefit'])
Z([[7],[3,'showGift']])
Z([3,'_tic'])
Z([3,'jsc__bi-icon'])
Z([3,'point-gift-o'])
Z([[7],[3,'showCoupon']])
Z(z[3])
Z(z[4])
Z([3,'coupon-o'])
Z([[7],[3,'showPoint']])
Z(z[3])
Z(z[4])
Z([3,'points'])
Z(z[3])
Z([3,'_p'])
Z([3,'jsc__btn'])
Z([[8],'tap',[[8],'en',[1,'handleConfirm']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_22);return __WXML_GLOBAL__.ops_cached.$gwx68_22
}
function gz$gwx68_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_23)return __WXML_GLOBAL__.ops_cached.$gwx68_23
__WXML_GLOBAL__.ops_cached.$gwx68_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'join-notice'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z([[7],[3,'joinSuccess']])
Z(z[0])
Z(z[1])
Z([[8],'onConfirm',[[8],'en',[1,'handleSuccessConfirm']]])
Z([[7],[3,'giftBag']])
Z([[2,'!'],[[7],[3,'joinSuccess']]])
Z(z[0])
Z([[7],[3,'levelGapInfo']])
Z([[7],[3,'missionList']])
Z([[7],[3,'levelGroupMode']])
Z(z[0])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_23);return __WXML_GLOBAL__.ops_cached.$gwx68_23
}
function gz$gwx68_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_24)return __WXML_GLOBAL__.ops_cached.$gwx68_24
__WXML_GLOBAL__.ops_cached.$gwx68_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'info-dialog'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([1,true])
Z([[7],[3,'show']])
Z(z[1])
Z(z[2])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'themeColors']],[3,'general']],[[7],[3,'buttonColor']]])
Z([3,'info-dialog__button'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[5])
Z([[7],[3,'btnTextStyle']])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_24);return __WXML_GLOBAL__.ops_cached.$gwx68_24
}
function gz$gwx68_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_25)return __WXML_GLOBAL__.ops_cached.$gwx68_25
__WXML_GLOBAL__.ops_cached.$gwx68_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'popupClass']])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'order-action-sheet'])
Z([3,'order-action-sheet__title'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'showClose']])
Z(z[2])
Z([3,'order-action-sheet__close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([[7],[3,'useCloseIconSlot']])
Z(z[1])
Z([3,'cross'])
Z([[2,'||'],[[7],[3,'buttonText']],[[7],[3,'useBottomSlot']]])
Z([3,'order-action-sheet__bottom'])
Z([[7],[3,'useBottomSlot']])
Z([3,'bottom'])
Z(z[1])
Z(z[2])
Z([1,true])
Z([[2,'||'],[[7],[3,'color']],[[6],[[7],[3,'themeColors']],[3,'general']]])
Z([3,'order-action-sheet__add'])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z([[7],[3,'buttonPlain']])
Z(z[26])
Z([[7],[3,'btnTextStyle']])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_25);return __WXML_GLOBAL__.ops_cached.$gwx68_25
}
function gz$gwx68_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_26)return __WXML_GLOBAL__.ops_cached.$gwx68_26
__WXML_GLOBAL__.ops_cached.$gwx68_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_26);return __WXML_GLOBAL__.ops_cached.$gwx68_26
}
function gz$gwx68_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_27)return __WXML_GLOBAL__.ops_cached.$gwx68_27
__WXML_GLOBAL__.ops_cached.$gwx68_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_27);return __WXML_GLOBAL__.ops_cached.$gwx68_27
}
function gz$gwx68_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_28)return __WXML_GLOBAL__.ops_cached.$gwx68_28
__WXML_GLOBAL__.ops_cached.$gwx68_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'channelNotice']]]])
Z([3,'payChannel'])
Z([[6],[[7],[3,'cx']],[3,'channel']])
Z([3,'title'])
Z(z[0])
Z([[7],[3,'channel']])
Z([[2,'?:'],[[6],[[7],[3,'channel']],[3,'available']],[1,''],[1,'opacity: 0.5']])
Z([3,'height: 20px'])
Z([[7],[3,'balanceDesc']])
Z([[7],[3,'channelNotice']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'selected']],[3,'payChannel']],[[6],[[7],[3,'channel']],[3,'payChannel']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selected']],[3,'ext']]],[[2,'!'],[[6],[[6],[[7],[3,'selected']],[3,'ext']],[3,'instalments']]]]])
Z(z[0])
Z([[6],[[7],[3,'cx']],[3,'center']])
Z([[7],[3,'themeColor']])
Z([3,'success'])
Z([3,'16'])
Z([3,'right-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_28);return __WXML_GLOBAL__.ops_cached.$gwx68_28
}
function gz$gwx68_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_29)return __WXML_GLOBAL__.ops_cached.$gwx68_29
__WXML_GLOBAL__.ops_cached.$gwx68_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([3,'background: transparent'])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'channel'])
Z([[7],[3,'channels']])
Z([3,'payChannel'])
Z(z[0])
Z(z[1])
Z([[7],[3,'channel']])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'instalment']])
Z([[7],[3,'selected']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_29);return __WXML_GLOBAL__.ops_cached.$gwx68_29
}
function gz$gwx68_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_30)return __WXML_GLOBAL__.ops_cached.$gwx68_30
__WXML_GLOBAL__.ops_cached.$gwx68_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_30);return __WXML_GLOBAL__.ops_cached.$gwx68_30
}
function gz$gwx68_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_31)return __WXML_GLOBAL__.ops_cached.$gwx68_31
__WXML_GLOBAL__.ops_cached.$gwx68_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([1,false])
Z([3,'pay-login__wrapper'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'pay-login--root'])
Z(z[0])
Z([3,'_p'])
Z([3,'cashier-pre__header-icon cashier-pre__header-icon--right'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([3,'close'])
Z([3,'20px'])
Z([3,'pay-login__content'])
Z(z[0])
Z(z[7])
Z([3,'pay-login__input'])
Z([[8],'change',[[8],'en',[1,'onPasswordChange']]])
Z(z[4])
Z(z[3])
Z([3,'请输入登录密码'])
Z([3,'password'])
Z([[7],[3,'password']])
Z(z[0])
Z(z[7])
Z(z[3])
Z([3,'pay-login__btn'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'submit']],[[7],[3,'password']]]]]]])
Z([3,'normal'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_31);return __WXML_GLOBAL__.ops_cached.$gwx68_31
}
function gz$gwx68_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_32)return __WXML_GLOBAL__.ops_cached.$gwx68_32
__WXML_GLOBAL__.ops_cached.$gwx68_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'pay-passer__root'])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'pay-passer__content'])
Z(z[0])
Z([[7],[3,'length']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'delete',[[8],'en',[1,'onDelete']]]])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx68_32);return __WXML_GLOBAL__.ops_cached.$gwx68_32
}
function gz$gwx68_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_33)return __WXML_GLOBAL__.ops_cached.$gwx68_33
__WXML_GLOBAL__.ops_cached.$gwx68_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'show-list']]]]]])
Z([[6],[[7],[3,'classnames']],[3,'selected']])
Z([3,'_tic'])
Z([[7],[3,'channel']])
Z([3,'margin: 0 3px'])
Z([3,'0.9'])
Z([3,'height: 20px'])
Z(z[3])
Z([3,'#bebfbe'])
Z([3,'margin-left: 4px'])
Z([3,'arrow'])
Z([3,'12'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_33);return __WXML_GLOBAL__.ops_cached.$gwx68_33
}
function gz$gwx68_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_34)return __WXML_GLOBAL__.ops_cached.$gwx68_34
__WXML_GLOBAL__.ops_cached.$gwx68_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'amount']],[1,0]])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'filteredChannels']]])
Z([3,'1'])
Z([[2,'+'],[[2,'+'],[1,'cashier-pre__container'],[1,' ']],[[7],[3,'customClass']]])
Z(z[1])
Z([[7],[3,'selected']])
Z(z[1])
Z([3,'_p'])
Z(z[6])
Z([[8],'showList',[[8],'en',[1,'doShowList']]])
Z([[7],[3,'instalment']])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[6],[[7],[3,'dialogOptions']],[3,'cancelButtonText']])
Z([[6],[[7],[3,'dialogOptions']],[3,'confirmButtonText']])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'closeDialog']]],[[8],'confirm',[[8],'en',[1,'onDialogConfirm']]]],[[8],'cancel',[[8],'en',[1,'onDialogCancel']]]])
Z([[6],[[7],[3,'dialogOptions']],[3,'message']])
Z([[7],[3,'showDialog']])
Z([[6],[[7],[3,'dialogOptions']],[3,'showCancelButton']])
Z(z[1])
Z([3,'van-toast'])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onPayLoginClose']]],[[8],'change',[[8],'en',[1,'onPayLoginChange']]]],[[8],'submit',[[8],'en',[1,'onPayLoginSubmit']]]],[[8],'forget',[[8],'en',[1,'onPayLoginForget']]]])
Z([[7],[3,'loginPass']])
Z([[7],[3,'mobile']])
Z([[7],[3,'showPayLogin']])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[9],[[9],[[9],[[8],'forgetPass',[[8],'en',[1,'onPayPassForget']]],[[8],'update',[[8],'en',[1,'onPayPassUpdate']]]],[[8],'full',[[8],'en',[1,'onPayPassCheck']]]],[[8],'close',[[8],'en',[1,'onPayPassClose']]]])
Z([[7],[3,'computedHeight']])
Z([3,'background: transparent'])
Z([[7],[3,'payPass']])
Z([[7],[3,'showPayPasser']])
Z(z[1])
Z(z[8])
Z(z[8])
Z([[7],[3,'filteredChannels']])
Z([[9],[[8],'change',[[8],'en',[1,'onChannelChange']]],[[8],'close',[[8],'en',[1,'closeList']]]])
Z(z[39])
Z(z[11])
Z(z[6])
Z([[7],[3,'showList']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_34);return __WXML_GLOBAL__.ops_cached.$gwx68_34
}
function gz$gwx68_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_35)return __WXML_GLOBAL__.ops_cached.$gwx68_35
__WXML_GLOBAL__.ops_cached.$gwx68_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'cert-info-popup'])
Z([3,'right'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'999'])
Z(z[0])
Z([3,'_p'])
Z([3,'cert-info-btn'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_35);return __WXML_GLOBAL__.ops_cached.$gwx68_35
}
function gz$gwx68_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_36)return __WXML_GLOBAL__.ops_cached.$gwx68_36
__WXML_GLOBAL__.ops_cached.$gwx68_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'cert-notice'])
Z([3,'_p'])
Z([3,'cert-notice-bar'])
Z([[8],'tap',[[8],'en',[1,'triggerPopup']]])
Z([3,'_tic'])
Z([3,'#155BD4'])
Z([3,'info-o'])
Z([3,'14'])
Z(z[5])
Z([3,'#323233'])
Z([3,'cert-notice-bar-icon'])
Z([3,'arrow'])
Z(z[8])
Z(z[5])
Z(z[2])
Z([[8],'close',[[8],'en',[1,'triggerPopup']]])
Z([[7],[3,'isWsc']])
Z([[7],[3,'showPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_36);return __WXML_GLOBAL__.ops_cached.$gwx68_36
}
function gz$gwx68_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_37)return __WXML_GLOBAL__.ops_cached.$gwx68_37
__WXML_GLOBAL__.ops_cached.$gwx68_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'fastJoinHeaderInfo']])
Z([[7],[3,'shopInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_37);return __WXML_GLOBAL__.ops_cached.$gwx68_37
}
function gz$gwx68_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_38)return __WXML_GLOBAL__.ops_cached.$gwx68_38
__WXML_GLOBAL__.ops_cached.$gwx68_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z([[9],[[9],[[8],'onUpdateCloseStatus',[[8],'en',[1,'onUpdateCloseStatus']]],[[8],'onUpdateShopInfo',[[8],'en',[1,'onUpdateShopInfo']]]],[[8],'onUpdateHeadType',[[8],'en',[1,'onUpdateHeadType']]]])
Z([[7],[3,'launchArgs']])
Z([[7],[3,'show']])
Z([[7],[3,'userInfo']])
Z([3,'header'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-65']])
Z(z[0])
Z([[7],[3,'fastJoinHeaderInfo']])
Z([[7],[3,'rmId']])
Z([[7],[3,'shopInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_38);return __WXML_GLOBAL__.ops_cached.$gwx68_38
}
function gz$gwx68_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_39)return __WXML_GLOBAL__.ops_cached.$gwx68_39
__WXML_GLOBAL__.ops_cached.$gwx68_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'haitao-notification'])
Z([3,'price-intro'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_39);return __WXML_GLOBAL__.ops_cached.$gwx68_39
}
function gz$gwx68_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_40)return __WXML_GLOBAL__.ops_cached.$gwx68_40
__WXML_GLOBAL__.ops_cached.$gwx68_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'serverStatus']],[3,'fetchSuccess']])
Z([3,'goods-detail-block'])
Z([3,'js-nav-detail'])
Z([[7],[3,'isNormalTplStyle']])
Z([[7],[3,'showTabs']])
Z([[7],[3,'activeType']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'var(--general)'])
Z([[8],'change',[[8],'en',[1,'handleTabChange']]])
Z([3,'nav-wrapper'])
Z([[7],[3,'pid']])
Z([1,5])
Z([3,'tab'])
Z([[7],[3,'finalTabs']])
Z([3,'type'])
Z(z[6])
Z([[6],[[7],[3,'tab']],[3,'type']])
Z(z[11])
Z([[6],[[7],[3,'tab']],[3,'desc']])
Z([[7],[3,'isShowDetailInfo']])
Z(z[6])
Z([[7],[3,'goodsBaseInfo']])
Z([[6],[[7],[3,'staticConfig']],[3,'goodsPriceIntro']])
Z([[6],[[7],[3,'staticConfig']],[3,'haitaoDesc']])
Z([[7],[3,'shopBaseInfo']])
Z(z[6])
Z([[7],[3,'showDetailTitle']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-9']])
Z(z[6])
Z([[7],[3,'rmId']])
Z(z[6])
Z([[2,'&&'],[[6],[[7],[3,'featureComponents']],[3,'length']],[[7],[3,'isStartRender']]])
Z(z[28])
Z(z[6])
Z([3,'b7-63'])
Z([3,'goods'])
Z(z[28])
Z(z[6])
Z(z[24])
Z([[6],[[7],[3,'goodsBaseInfo']],[3,'isHaitao']])
Z(z[30])
Z([3,'haitao-notification'])
Z(z[28])
Z(z[6])
Z(z[23])
Z(z[30])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'name']])
Z([3,'price-intro'])
Z([[2,'==='],[[7],[3,'activeType']],[[6],[[7],[3,'TAB_TYPE']],[3,'FAQ']]])
Z(z[6])
Z([[6],[[7],[3,'staticConfig']],[3,'faq']])
Z(z[6])
Z([1,false])
Z([3,'item'])
Z([[7],[3,'simpleTabs']])
Z([3,'desc'])
Z(z[6])
Z(z[7])
Z([[8],'tap',[[9],[[8],'en',[1,'onCellClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([1,true])
Z([[6],[[7],[3,'item']],[3,'desc']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_40);return __WXML_GLOBAL__.ops_cached.$gwx68_40
}
function gz$gwx68_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_41)return __WXML_GLOBAL__.ops_cached.$gwx68_41
__WXML_GLOBAL__.ops_cached.$gwx68_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_41);return __WXML_GLOBAL__.ops_cached.$gwx68_41
}
function gz$gwx68_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_42)return __WXML_GLOBAL__.ops_cached.$gwx68_42
__WXML_GLOBAL__.ops_cached.$gwx68_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isHaitao']])
Z([3,'_tic'])
Z([[7],[3,'haitaoDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_42);return __WXML_GLOBAL__.ops_cached.$gwx68_42
}
function gz$gwx68_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_43)return __WXML_GLOBAL__.ops_cached.$gwx68_43
__WXML_GLOBAL__.ops_cached.$gwx68_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'goodsPriceIntro']])
Z([[7],[3,'shopName']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_43);return __WXML_GLOBAL__.ops_cached.$gwx68_43
}
function gz$gwx68_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_44)return __WXML_GLOBAL__.ops_cached.$gwx68_44
__WXML_GLOBAL__.ops_cached.$gwx68_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'movable-area'])
Z(z[0])
Z([3,'_p'])
Z(z[3])
Z([3,'movable-view'])
Z([3,'20'])
Z([[9],[[8],'change',[[8],'en',[1,'handleChange']]],[[8],'touchend',[[8],'en',[1,'handleTouchend']]]])
Z([3,'all'])
Z([[7],[3,'isFullScreen']])
Z([[7],[3,'x']])
Z([[7],[3,'y']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_44);return __WXML_GLOBAL__.ops_cached.$gwx68_44
}
function gz$gwx68_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_45)return __WXML_GLOBAL__.ops_cached.$gwx68_45
__WXML_GLOBAL__.ops_cached.$gwx68_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowBlock']])
Z([3,'_tic'])
Z([[7],[3,'danmakuSource']])
Z([[7],[3,'isFullScreen']])
Z([3,'video-content'])
Z([[7],[3,'themeCSS']])
Z([3,'_p'])
Z([3,'video-content--main'])
Z([[8],'tap',[[8],'en',[1,'handleContentClick']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-62']])
Z(z[1])
Z(z[6])
Z([3,'explain-video--controls'])
Z([[7],[3,'controlsStyle']])
Z([[6],[[7],[3,'explainVideo']],[3,'coverUrl']])
Z([3,'goodsVideo'])
Z([[8],'videoReady',[[8],'en',[1,'onVideoReady']]])
Z(z[3])
Z([3,'100%'])
Z(z[3])
Z(z[3])
Z([1,false])
Z([[2,'!'],[[7],[3,'isFullScreen']]])
Z([1,true])
Z(z[21])
Z(z[23])
Z([3,'explain-video--play_icon'])
Z([[6],[[7],[3,'cloudConfig']],[3,'playIconUrl']])
Z([[6],[[7],[3,'explainVideo']],[3,'videoUrl']])
Z(z[18])
Z(z[6])
Z([3,'video-content--close_icon t-text'])
Z([[8],'tap',[[8],'en',[1,'handleCloseBlock']]])
Z(z[1])
Z([3,'#fff'])
Z([3,'display: flex'])
Z([3,'cross'])
Z([3,'10'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_45);return __WXML_GLOBAL__.ops_cached.$gwx68_45
}
function gz$gwx68_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_46)return __WXML_GLOBAL__.ops_cached.$gwx68_46
__WXML_GLOBAL__.ops_cached.$gwx68_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTopNavBar']])
Z([[7],[3,'activeIndex']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'var(--general)'])
Z([[8],'tap',[[8],'en',[1,'goAnchor']]])
Z([3,'m-nav-bar__line'])
Z([3,'26'])
Z([3,'nav-wrapper'])
Z([[7],[3,'pid']])
Z([3,'m-nav-bar__tab--active'])
Z([3,'m-nav-bar__tab'])
Z([3,'item'])
Z([[7],[3,'navTabList']])
Z([3,'name'])
Z(z[2])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'name']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_46);return __WXML_GLOBAL__.ops_cached.$gwx68_46
}
function gz$gwx68_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_47)return __WXML_GLOBAL__.ops_cached.$gwx68_47
__WXML_GLOBAL__.ops_cached.$gwx68_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'dmcJump',[[8],'en',[1,'dmcJump']]])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'routeData']])
Z([[7],[3,'shopBaseInfo']])
Z([[7],[3,'shopMpInfo']])
Z([[7],[3,'themeVars']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_47);return __WXML_GLOBAL__.ops_cached.$gwx68_47
}
function gz$gwx68_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_48)return __WXML_GLOBAL__.ops_cached.$gwx68_48
__WXML_GLOBAL__.ops_cached.$gwx68_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'follow-popup'])
Z([[7],[3,'popOverlayStyle']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_48);return __WXML_GLOBAL__.ops_cached.$gwx68_48
}
function gz$gwx68_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_49)return __WXML_GLOBAL__.ops_cached.$gwx68_49
__WXML_GLOBAL__.ops_cached.$gwx68_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'mo-popup'])
Z([1,true])
Z([[9],[[8],'close',[[8],'en',[1,'onPopupClose']]],[[8],'afterLeave',[[8],'en',[1,'handleAfterClose']]]])
Z([3,'bottom'])
Z(z[4])
Z(z[4])
Z([[7],[3,'showPopup']])
Z([3,'mo-container'])
Z([[7],[3,'themeVars']])
Z(z[0])
Z([3,'mo-title-icon'])
Z([3,'#07C160'])
Z([3,'checked'])
Z([3,'18px'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'comboList']])
Z([3,'recommendType'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[7],[3,'item']])
Z([[7],[3,'ctxObj']])
Z([[9],[[8],'goToCart',[[8],'en',[1,'goToCart']]],[[8],'popupClose',[[8],'en',[1,'handleClose']]]])
Z([[7],[3,'index']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'offlineId']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_49);return __WXML_GLOBAL__.ops_cached.$gwx68_49
}
function gz$gwx68_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_50)return __WXML_GLOBAL__.ops_cached.$gwx68_50
__WXML_GLOBAL__.ops_cached.$gwx68_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mo-combo-item J-viewlog'])
Z([[6],[[7],[3,'combo']],[3,'comboViewLog']])
Z([3,'_tic'])
Z([3,'title-icon'])
Z([[6],[[7],[3,'combo']],[3,'comboTitleIcon']])
Z([3,'item-list-container'])
Z([3,'item-first'])
Z(z[2])
Z([3,'_p'])
Z([3,'item-list-content J-viewlog'])
Z([[7],[3,'ctx']])
Z([[8],'popupClose',[[8],'en',[1,'hanldePopupClose']]])
Z([[2,'||'],[[6],[[7],[3,'justAddGoods']],[3,'goodsViewLog']],[1,'']])
Z([[7],[3,'justAddGoods']])
Z([3,'id'])
Z(z[2])
Z([3,'item-first-icon'])
Z([3,'#DCDEE0'])
Z([3,'plus'])
Z([3,'12px'])
Z([3,'item'])
Z([[7],[3,'comboGoodsList']])
Z(z[14])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[9],[[8],'changeChecked',[[8],'en',[1,'handleCheckedChange']]],[[8],'popupClose',[[8],'en',[1,'hanldePopupClose']]]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'goodsViewLog']],[1,'']])
Z([[7],[3,'item']])
Z([3,'total-block'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'totalDecrease']]],[[7],[3,'originPrice']]],[[2,'>'],[[7],[3,'originPrice']],[[7],[3,'sumPromotionTotalPrice']]]])
Z([[7],[3,'totalDecrease']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_50);return __WXML_GLOBAL__.ops_cached.$gwx68_50
}
function gz$gwx68_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_51)return __WXML_GLOBAL__.ops_cached.$gwx68_51
__WXML_GLOBAL__.ops_cached.$gwx68_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'item-image_block'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGoDetail']],[[8],'et',[1,'stop']]]])
Z([[6],[[7],[3,'goods']],[3,'isAddToShoppingCart']])
Z(z[0])
Z([a,[1,'item-select'],[3,' '],[[2,'?:'],[[6],[[7],[3,'goods']],[3,'isChecked']],[1,'isChecked'],[1,'unChecked']]])
Z([[8],'tap',[[9],[[8],'en',[1,'handleCheckboxTap']],[[8],'et',[1,'stop']]]])
Z([3,'_tic'])
Z([a,[1,'item-select-icon'],z[5][2],[[2,'?:'],[[6],[[7],[3,'goods']],[3,'isChecked']],[1,'item-theme-color'],[1,'item-theme-color-uncheck']]])
Z([[7],[3,'iconName']])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_51);return __WXML_GLOBAL__.ops_cached.$gwx68_51
}
function gz$gwx68_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_52)return __WXML_GLOBAL__.ops_cached.$gwx68_52
__WXML_GLOBAL__.ops_cached.$gwx68_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isWechatLive']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z([[9],[[9],[[8],'closePopup',[[8],'en',[1,'closePopup']]],[[8],'countDownChange',[[8],'en',[1,'onCountDownChange']]]],[[8],'showSku',[[8],'en',[1,'showSku']]]])
Z([[7],[3,'detail']])
Z([[7],[3,'formattedTime']])
Z([[2,'&&'],[[7],[3,'isWechatLive']],[[7],[3,'show']]])
Z([[7],[3,'time']])
Z(z[0])
Z(z[1])
Z(z[2])
Z([[8],'showPopup',[[8],'en',[1,'showPopup']]])
Z(z[6])
Z(z[7])
Z([[7],[3,'liveIconData']])
Z([[2,'&&'],[[7],[3,'isWechatLive']],[[2,'!'],[[7],[3,'show']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_52);return __WXML_GLOBAL__.ops_cached.$gwx68_52
}
function gz$gwx68_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_53)return __WXML_GLOBAL__.ops_cached.$gwx68_53
__WXML_GLOBAL__.ops_cached.$gwx68_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_53);return __WXML_GLOBAL__.ops_cached.$gwx68_53
}
function gz$gwx68_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_54)return __WXML_GLOBAL__.ops_cached.$gwx68_54
__WXML_GLOBAL__.ops_cached.$gwx68_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([1,false])
Z([3,'overflow: visible;'])
Z([1,true])
Z([[7],[3,'show']])
Z(z[0])
Z([3,'_p'])
Z([[8],'change',[[8],'en',[1,'onCountDownChange']]])
Z([[7],[3,'time']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx68_54);return __WXML_GLOBAL__.ops_cached.$gwx68_54
}
function gz$gwx68_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_55)return __WXML_GLOBAL__.ops_cached.$gwx68_55
__WXML_GLOBAL__.ops_cached.$gwx68_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'closeTips']]])
Z([[7],[3,'showTips']])
Z([1,100])
Z(z[1])
Z(z[2])
Z([3,'saleReminderPopup'])
Z([[8],'saleReminderSuccess',[[8],'en',[1,'handleSaleReminderSuccess']]])
Z([[6],[[7],[3,'staticConfig']],[3,'saleReminder']])
Z(z[1])
Z(z[2])
Z(z[2])
Z([3,'stockReminderPopup'])
Z([[9],[[8],'stockReminderSuccess',[[8],'en',[1,'handleStockReminderSuccess']]],[[8],'hideSku',[[8],'en',[1,'handleHideSku']]]])
Z([[6],[[7],[3,'staticConfig']],[3,'stockReminder']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_55);return __WXML_GLOBAL__.ops_cached.$gwx68_55
}
function gz$gwx68_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_56)return __WXML_GLOBAL__.ops_cached.$gwx68_56
__WXML_GLOBAL__.ops_cached.$gwx68_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'sale-reminder-popup'])
Z([[8],'close',[[8],'en',[1,'closeSaleReminderPopup']]])
Z([3,'bottom'])
Z([1,true])
Z(z[6])
Z([[7],[3,'isShow']])
Z(z[8])
Z(z[1])
Z(z[5])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z(z[1])
Z([3,'default-button'])
Z([[8],'tap',[[8],'en',[1,'closeSaleReminderPopup']]])
Z(z[6])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_56);return __WXML_GLOBAL__.ops_cached.$gwx68_56
}
function gz$gwx68_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_57)return __WXML_GLOBAL__.ops_cached.$gwx68_57
__WXML_GLOBAL__.ops_cached.$gwx68_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'stock-reminder-pop'])
Z([[8],'close',[[8],'en',[1,'closeStockReminderPopup']]])
Z([3,'bottom'])
Z([1,true])
Z(z[6])
Z([[7],[3,'isShow']])
Z(z[1])
Z(z[5])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z(z[1])
Z([3,'default-button'])
Z([[8],'tap',[[8],'en',[1,'closeStockReminderPopup']]])
Z(z[6])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_57);return __WXML_GLOBAL__.ops_cached.$gwx68_57
}
function gz$gwx68_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_58)return __WXML_GLOBAL__.ops_cached.$gwx68_58
__WXML_GLOBAL__.ops_cached.$gwx68_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'popup-container '],[[2,'?:'],[[7],[3,'explainVideoFullScreen']],[1,'explain-video-opened'],[1,'']]])
Z([3,'_tic'])
Z([[7],[3,'pageReady']])
Z(z[1])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-41']])
Z(z[1])
Z([3,'b7-11'])
Z(z[1])
Z([3,'b7-27'])
Z(z[1])
Z([3,'b7-33'])
Z(z[1])
Z([3,'b7-60'])
Z(z[1])
Z([3,'b7-35'])
Z(z[1])
Z([3,'b7-37'])
Z(z[1])
Z([3,'b7-45'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-5']])
Z(z[1])
Z([3,'b28-24'])
Z([[2,'&&'],[[7],[3,'showMakeupOrder']],[[7],[3,'openGoodsMakeupOrder']]])
Z(z[1])
Z([3,'_p'])
Z(z[25])
Z([[7],[3,'loggerObj']])
Z([[9],[[8],'log',[[8],'en',[1,'doLog']]],[[8],'dmcJump',[[8],'en',[1,'dmcJump']]]])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'marketing']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'themeVars']])
Z(z[1])
Z(z[25])
Z([[8],'dmcJump',[[8],'en',[1,'dmcJump']]])
Z(z[29])
Z([[7],[3,'routeData']])
Z([[7],[3,'shopBaseInfo']])
Z([[7],[3,'shopMpInfo']])
Z(z[33])
Z(z[1])
Z(z[25])
Z(z[25])
Z([[9],[[8],'dmcJump',[[8],'en',[1,'dmcJump']]],[[8],'stockReminderSuccess',[[8],'en',[1,'handleReminderSuccess']]]])
Z([[7],[3,'goodsActivity']])
Z(z[29])
Z([[7],[3,'goodsMetaInfo']])
Z(z[30])
Z([[7],[3,'serverStatus']])
Z([[7],[3,'staticConfig']])
Z(z[33])
Z([[7],[3,'umpActivity']])
Z(z[1])
Z(z[25])
Z([[8],'updateIcon',[[8],'en',[1,'updateIcon']]])
Z(z[29])
Z(z[1])
Z(z[25])
Z(z[36])
Z(z[29])
Z(z[1])
Z(z[39])
Z(z[40])
Z(z[33])
Z([[7],[3,'alias']])
Z(z[1])
Z(z[25])
Z([[7],[3,'currentActivity']])
Z(z[36])
Z(z[30])
Z(z[1])
Z(z[1])
Z([[7],[3,'showVisitGift']])
Z(z[5])
Z(z[1])
Z(z[25])
Z([[8],'wechatSubscribeMessagePush',[[8],'en',[1,'handleWechatSubscribeMessagePush']]])
Z([[7],[3,'getUserInfo']])
Z(z[30])
Z([[7],[3,'rmId']])
Z(z[20])
Z(z[1])
Z(z[25])
Z(z[78])
Z(z[79])
Z(z[30])
Z(z[81])
Z([1,false])
Z(z[89])
Z(z[89])
Z(z[89])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-41']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-5']]])
Z(z[1])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx68_58);return __WXML_GLOBAL__.ops_cached.$gwx68_58
}
function gz$gwx68_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_59)return __WXML_GLOBAL__.ops_cached.$gwx68_59
__WXML_GLOBAL__.ops_cached.$gwx68_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'fission-goods-container'])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'alias'])
Z(z[1])
Z([a,[1,'goods-item'],[3,' '],[[7],[3,'itemClass']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageUrl']],[1,''],[1,'empty-item']]])
Z([[8],'tap',[[9],[[8],'en',[1,'goodsClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_59);return __WXML_GLOBAL__.ops_cached.$gwx68_59
}
function gz$gwx68_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_60)return __WXML_GLOBAL__.ops_cached.$gwx68_60
__WXML_GLOBAL__.ops_cached.$gwx68_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'follow-popup'])
Z([[8],'close',[[8],'en',[1,'hidePopUpMore']]])
Z([3,'bottom'])
Z(z[2])
Z(z[2])
Z([[7],[3,'show']])
Z(z[0])
Z([3,'info-o'])
Z([3,'#eeae33'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx68_60);return __WXML_GLOBAL__.ops_cached.$gwx68_60
}
function gz$gwx68_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_61)return __WXML_GLOBAL__.ops_cached.$gwx68_61
__WXML_GLOBAL__.ops_cached.$gwx68_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'border-radius: 6px;'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z([[7],[3,'questionData']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'questionData']],[3,'optionList']])
Z(z[6])
Z(z[1])
Z([3,'question__item'])
Z([[8],'tap',[[9],[[8],'en',[1,'onChange']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'key']]]]]]])
Z(z[0])
Z([3,'#07c160'])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([[7],[3,'radio']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_61);return __WXML_GLOBAL__.ops_cached.$gwx68_61
}
function gz$gwx68_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_62)return __WXML_GLOBAL__.ops_cached.$gwx68_62
__WXML_GLOBAL__.ops_cached.$gwx68_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'err-info'])
Z([[6],[[7],[3,'detail']],[3,'desc']])
Z([[6],[[7],[3,'detail']],[3,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_62);return __WXML_GLOBAL__.ops_cached.$gwx68_62
}
function gz$gwx68_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_63)return __WXML_GLOBAL__.ops_cached.$gwx68_63
__WXML_GLOBAL__.ops_cached.$gwx68_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'rules-popup'])
Z([[8],'close',[[8],'en',[1,'hideRule']]])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'活动规则'])
Z([1,10002])
Z(z[0])
Z([[7],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_63);return __WXML_GLOBAL__.ops_cached.$gwx68_63
}
function gz$gwx68_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_64)return __WXML_GLOBAL__.ops_cached.$gwx68_64
__WXML_GLOBAL__.ops_cached.$gwx68_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'friends-popup__pop'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([[7],[3,'nested']])
Z([3,'showModal'])
Z([3,'wecomStaffPopRef'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showModal']])
Z([[2,'!'],[[7],[3,'nested']]])
Z(z[0])
Z(z[1])
Z(z[9])
Z([3,'friends-popup__button theme__button--main theme__border'])
Z([[8],'tap',[[8],'en',[1,'handleClose']]])
Z(z[9])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_64);return __WXML_GLOBAL__.ops_cached.$gwx68_64
}
function gz$gwx68_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_65)return __WXML_GLOBAL__.ops_cached.$gwx68_65
__WXML_GLOBAL__.ops_cached.$gwx68_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([[6],[[7],[3,'wecomFriendsInfo']],[3,'qrCodeUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_65);return __WXML_GLOBAL__.ops_cached.$gwx68_65
}
function gz$gwx68_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_66)return __WXML_GLOBAL__.ops_cached.$gwx68_66
__WXML_GLOBAL__.ops_cached.$gwx68_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'coupon']],[3,'unit']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_66);return __WXML_GLOBAL__.ops_cached.$gwx68_66
}
function gz$gwx68_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_67)return __WXML_GLOBAL__.ops_cached.$gwx68_67
__WXML_GLOBAL__.ops_cached.$gwx68_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'visit-coupon-list '],[[7],[3,'couponListClass']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'fetchedCoupons']],[3,'length']],[1,0]])
Z([3,'_tic'])
Z([3,'coupon'])
Z([[6],[[7],[3,'detail']],[3,'fetchedCoupons']])
Z([3,'id'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-41']])
Z(z[2])
Z([3,'_p'])
Z(z[8])
Z([[7],[3,'coupon']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'subscribeMessage',[[8],'en',[1,'subscribeMessage']]]])
Z([1,false])
Z([[6],[[7],[3,'detail']],[3,'kdtId']])
Z([[7],[3,'rmId']])
Z([[7],[3,'source']])
Z(z[3])
Z(z[4])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-5']])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'b28-13'])
Z(z[15])
Z(z[5])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[15])
Z(z[5])
Z([[6],[[7],[3,'detail']],[3,'subTitle']])
Z([[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'payCoupons']],[3,'length']],[1,0]])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'detail']],[3,'payCoupons']])
Z(z[5])
Z(z[6])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[11])
Z([1,true])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[3])
Z(z[47])
Z(z[18])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[11])
Z(z[55])
Z(z[13])
Z(z[26])
Z(z[15])
Z(z[5])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[11])
Z(z[55])
Z(z[13])
Z(z[14])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[15])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx68_67);return __WXML_GLOBAL__.ops_cached.$gwx68_67
}
function gz$gwx68_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_68)return __WXML_GLOBAL__.ops_cached.$gwx68_68
__WXML_GLOBAL__.ops_cached.$gwx68_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([1,false])
Z([3,'background-color: transparent;padding: 48px 0;'])
Z([1,true])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'detail']],[3,'useSelfStyle']])
Z([a,[1,'gift-wrap'],[3,' '],[[2,'+'],[1,'gift-wrap-'],[[6],[[7],[3,'detail']],[3,'showType']]]])
Z([[6],[[7],[3,'detail']],[3,'style']])
Z([[6],[[7],[3,'detail']],[3,'hasCoupon']])
Z(z[0])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-41']])
Z(z[0])
Z([3,'_p'])
Z(z[12])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'subscribeMessage',[[8],'en',[1,'subscribeMessage']]]])
Z([[7],[3,'detail']])
Z([[7],[3,'rmId']])
Z([[7],[3,'source']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-5']])
Z(z[0])
Z(z[12])
Z(z[12])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[17])
Z(z[0])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx68_68);return __WXML_GLOBAL__.ops_cached.$gwx68_68
}
function gz$gwx68_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_69)return __WXML_GLOBAL__.ops_cached.$gwx68_69
__WXML_GLOBAL__.ops_cached.$gwx68_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-41']])
Z(z[1])
Z([3,'_p'])
Z(z[4])
Z([[9],[[8],'closePop',[[8],'en',[1,'handleClose']]],[[8],'subscribeMessage',[[8],'en',[1,'subscribeMessage']]]])
Z([[7],[3,'getUserInfo']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'rmId']])
Z([1,2])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-5']])
Z(z[1])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([1,false])
Z(z[19])
Z(z[19])
Z(z[19])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx68_69);return __WXML_GLOBAL__.ops_cached.$gwx68_69
}
function gz$gwx68_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_70)return __WXML_GLOBAL__.ops_cached.$gwx68_70
__WXML_GLOBAL__.ops_cached.$gwx68_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'visit-gift-container'])
Z([3,'_tic'])
Z([[7],[3,'showUserAuth']])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-41']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-5']]])
Z([[7],[3,'authTypeList']])
Z(z[1])
Z([3,'_p'])
Z([3,'cap-coupon__userauth'])
Z([[8],'next',[[8],'en',[1,'handleLogin']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-41']])
Z(z[1])
Z(z[6])
Z(z[6])
Z(z[6])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'closeVisitGift']]],[[8],'showRule',[[8],'en',[1,'showRule']]]],[[8],'subscribeMessage',[[8],'en',[1,'subscribeMessage']]]])
Z([[7],[3,'detail']])
Z([[7],[3,'rmId']])
Z([[7],[3,'showGiftPop']])
Z([[7],[3,'source']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-5']])
Z(z[1])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z([1,false])
Z(z[31])
Z(z[31])
Z(z[31])
Z(z[21])
Z(z[1])
Z(z[6])
Z([[8],'hideRule',[[8],'en',[1,'hideRule']]])
Z(z[9])
Z([[7],[3,'shopMetaInfo']])
Z([[6],[[7],[3,'detail']],[3,'shopName']])
Z([[7],[3,'ruleVisible']])
Z([[6],[[7],[3,'detail']],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_70);return __WXML_GLOBAL__.ops_cached.$gwx68_70
}
function gz$gwx68_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_71)return __WXML_GLOBAL__.ops_cached.$gwx68_71
__WXML_GLOBAL__.ops_cached.$gwx68_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_71);return __WXML_GLOBAL__.ops_cached.$gwx68_71
}
function gz$gwx68_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_72)return __WXML_GLOBAL__.ops_cached.$gwx68_72
__WXML_GLOBAL__.ops_cached.$gwx68_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tb__container'])
Z([[6],[[7],[3,'imageList']],[3,'length']])
Z([3,'_tic'])
Z([[7],[3,'imageList']])
Z([3,'tb__base-info'])
Z([[7],[3,'price']])
Z([[6],[[7],[3,'goodsBaseInfo']],[3,'sellPoint']])
Z([[2,'&&'],[[7],[3,'originPrice']],[[2,'!=='],[[7],[3,'originPrice']],[1,'0.00']]])
Z([[7],[3,'existsTags']])
Z([3,'st'])
Z([[7],[3,'shopBrandTag']])
Z([[7],[3,'shopOfficialTag']])
Z([[6],[[7],[3,'goodsStockOpt']],[3,'showBlock']])
Z(z[2])
Z([1,false])
Z([[6],[[7],[3,'goodsStockOpt']],[3,'showSoldNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_72);return __WXML_GLOBAL__.ops_cached.$gwx68_72
}
function gz$gwx68_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_73)return __WXML_GLOBAL__.ops_cached.$gwx68_73
__WXML_GLOBAL__.ops_cached.$gwx68_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeCSS']])
Z([[6],[[7],[3,'orderPromotions']],[3,'length']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[2,'?:'],[[7],[3,'customClass']],[[7],[3,'customClass']],[1,'long-cell']])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([1,true])
Z([3,'活动优惠'])
Z([[7],[3,'value']])
Z([3,'activity-cell-value'])
Z(z[2])
Z([[2,'!'],[[7],[3,'notUseDialog']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-61']])
Z([[7],[3,'orderPromotions']])
Z(z[2])
Z(z[3])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'rmId']])
Z([[7],[3,'showList']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_73);return __WXML_GLOBAL__.ops_cached.$gwx68_73
}
function gz$gwx68_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_74)return __WXML_GLOBAL__.ops_cached.$gwx68_74
__WXML_GLOBAL__.ops_cached.$gwx68_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'#fff'])
Z([3,'var(--main-text, #fff)'])
Z([3,'知道了'])
Z([3,'activity-dialog'])
Z([3,'var(--main-bg, #323233)'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'show']])
Z([1,false])
Z([[7],[3,'themeColors']])
Z([3,'活动优惠'])
Z([3,'item'])
Z([[7],[3,'formattedActs']])
Z([3,'promotionTypeName'])
Z(z[0])
Z(z[12])
Z([3,'activity-dialog__list-item'])
Z([3,'activity-dialog__list-item--value'])
Z([[6],[[7],[3,'item']],[3,'promotionTypeName']])
Z(z[0])
Z([[6],[[7],[3,'themeColors']],[1,'ump-tag-bg']])
Z([3,'activity-dialog__tag'])
Z([1,true])
Z([3,'small'])
Z([3,'icon'])
Z([3,'var(--ump-tag-text, #fff)'])
Z([[6],[[7],[3,'item']],[3,'decrease']])
Z([[7],[3,'decreaseTotal']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_74);return __WXML_GLOBAL__.ops_cached.$gwx68_74
}
function gz$gwx68_75(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_75)return __WXML_GLOBAL__.ops_cached.$gwx68_75
__WXML_GLOBAL__.ops_cached.$gwx68_75=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([[2,'?:'],[[7],[3,'customClass']],[[7],[3,'customClass']],[1,'long-cell']])
Z([[8],'tap',[[8],'en',[1,'showCouponList']]])
Z(z[4])
Z([[7],[3,'title']])
Z([[7],[3,'titleWidth']])
Z([3,'coupon-title-wrap'])
Z([3,'title'])
Z([[2,'>'],[[6],[[7],[3,'chosenCoupons']],[3,'length']],[1,1]])
Z(z[1])
Z([[7],[3,'tagBackgroundColor']])
Z([3,'medium'])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_75);return __WXML_GLOBAL__.ops_cached.$gwx68_75
}
function gz$gwx68_76(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_76)return __WXML_GLOBAL__.ops_cached.$gwx68_76
__WXML_GLOBAL__.ops_cached.$gwx68_76=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'action-buttons'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'custom-button'])
Z([3,'action-button action-button__first'])
Z([[7],[3,'clsFirst']])
Z([[8],'tap',[[8],'en',[1,'onClear']]])
Z([3,'large'])
Z([3,'warning'])
Z(z[1])
Z(z[2])
Z(z[3])
Z([3,'action-button action-button__last'])
Z([[7],[3,'clsLast']])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[7])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_76);return __WXML_GLOBAL__.ops_cached.$gwx68_76
}
function gz$gwx68_77(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_77)return __WXML_GLOBAL__.ops_cached.$gwx68_77
__WXML_GLOBAL__.ops_cached.$gwx68_77=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'action-sheet'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z([1,true])
Z(z[8])
Z([[7],[3,'show']])
Z([3,'action-sheet__title'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'showClose']])
Z(z[1])
Z(z[2])
Z([3,'action-sheet__close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([[2,'||'],[[7],[3,'buttonText']],[[7],[3,'useBottomSlot']]])
Z([3,'action-sheet__bottom'])
Z([[7],[3,'useBottomSlot']])
Z(z[7])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'action-sheet__button'])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z(z[8])
Z([3,'large'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_77);return __WXML_GLOBAL__.ops_cached.$gwx68_77
}
function gz$gwx68_78(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_78)return __WXML_GLOBAL__.ops_cached.$gwx68_78
__WXML_GLOBAL__.ops_cached.$gwx68_78=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[1,'t-coupon'],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'t-coupon--disabled'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'t-coupon__body'])
Z([[7],[3,'extraDescription']])
Z([[2,'!'],[[7],[3,'disabled']]])
Z([3,'_tic'])
Z([[7],[3,'color']])
Z([3,'t-coupon__corner'])
Z([1,18])
Z([[7],[3,'chosen']])
Z([[7],[3,'cornerTag']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'disabled']],[[6],[[7],[3,'coupon']],[3,'reason']]],[[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[6],[[7],[3,'coupon']],[3,'description']]]])
Z([[2,'&&'],[[7],[3,'disabled']],[[6],[[7],[3,'coupon']],[3,'reason']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[6],[[7],[3,'coupon']],[3,'description']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_78);return __WXML_GLOBAL__.ops_cached.$gwx68_78
}
function gz$gwx68_79(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_79)return __WXML_GLOBAL__.ops_cached.$gwx68_79
__WXML_GLOBAL__.ops_cached.$gwx68_79=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'t-coupon-list'],[3,' '],[[7],[3,'customClass']]])
Z([3,'t-coupon-list__exchange-bar'])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z([1,false])
Z([1,true])
Z([3,'padding: 0 12px; background-color: transparent;'])
Z([[9],[[8],'change',[[8],'en',[1,'inInputCode']]],[[8],'clear',[[8],'en',[1,'onInputClear']]]])
Z([3,'t-coupon-list__input'])
Z([1,20])
Z([[7],[3,'inputPlaceholder']])
Z([3,'color: #c8c9cc !important;'])
Z([[7],[3,'currentCode']])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'themeColors']],[1,'ump-icon']])
Z([3,'t-coupon-list__exchange'])
Z([[8],'tap',[[8],'en',[1,'onClickExchangeButton']]])
Z([[7],[3,'isExchangeButtonDisabled']])
Z(z[6])
Z([3,'danger'])
Z(z[2])
Z(z[5])
Z([[6],[[7],[3,'themeColors']],[1,'icon']])
Z([3,'t-coupon-list__tab'])
Z([3,'tabs'])
Z([1,40])
Z([3,'t-coupon-list__nav'])
Z([3,'coupon-list-tab'])
Z(z[2])
Z(z[29])
Z([[7],[3,'enabledTitleStr']])
Z([[7],[3,'isInCouponOverWhitelist']])
Z([[2,'==='],[[7],[3,'isRecommendedCoupons']],[1,'notRecommend']])
Z(z[2])
Z(z[3])
Z([3,'customer-button t-coupon-list__tips-button'])
Z([3,'color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233)'])
Z([[8],'tap',[[8],'en',[1,'onClickRecommend']]])
Z(z[6])
Z([3,'mini'])
Z([[7],[3,'tabListCls']])
Z([3,'item'])
Z([[7],[3,'coupons']])
Z([3,'id'])
Z(z[2])
Z(z[3])
Z([[7],[3,'chosenCoupons']])
Z([[7],[3,'themeColor']])
Z([[7],[3,'item']])
Z([[7],[3,'currency']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[8],'onChange',[[8],'en',[1,'onChangeCoupon']]])
Z([[6],[[7],[3,'themeColors']],[1,'ump-price']])
Z([[2,'!'],[[6],[[7],[3,'coupons']],[3,'length']]])
Z(z[2])
Z(z[29])
Z([[7],[3,'disabledTitle']])
Z(z[42])
Z(z[43])
Z([[7],[3,'disabledCoupons']])
Z(z[45])
Z(z[2])
Z(z[50])
Z(z[51])
Z(z[6])
Z([[2,'!'],[[6],[[7],[3,'disabledCoupons']],[3,'length']]])
Z([[7],[3,'showCloseButton']])
Z(z[2])
Z(z[3])
Z(z[6])
Z([3,'t-coupon-list__close'])
Z([[8],'tap',[[8],'en',[1,'onClickCloseBtn']]])
Z(z[6])
Z([[2,'||'],[[7],[3,'closeButtonText']],[1,'不使用优惠券']])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx68_79);return __WXML_GLOBAL__.ops_cached.$gwx68_79
}
function gz$gwx68_80(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_80)return __WXML_GLOBAL__.ops_cached.$gwx68_80
__WXML_GLOBAL__.ops_cached.$gwx68_80=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([3,'coupon-list-popup'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'请选择优惠券'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'couponModel']],[3,'chosenCoupons']]]])
Z([[7],[3,'chosenCoupons']])
Z([[7],[3,'availableCoupons']])
Z([3,'coupon-list'])
Z([3,'couponContainer'])
Z([[9],[[8],'change',[[8],'en',[1,'onChange']]],[[8],'exchange',[[8],'en',[1,'onExchange']]]])
Z([[7],[3,'unavailableCoupons']])
Z([[7],[3,'exchanging']])
Z([[7],[3,'exchangeButtonText']])
Z([3,'coupon-list-container'])
Z([[7],[3,'isInCouponOverWhitelist']])
Z([[7],[3,'isRecommendedCoupons']])
Z([3,'coupon-list__list'])
Z([1,false])
Z(z[25])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([[7],[3,'themeColors']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'clear',[[8],'en',[1,'onClear']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'buttonStyle']])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx68_80);return __WXML_GLOBAL__.ops_cached.$gwx68_80
}
function gz$gwx68_81(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_81)return __WXML_GLOBAL__.ops_cached.$gwx68_81
__WXML_GLOBAL__.ops_cached.$gwx68_81=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showMarquee']],[[2,'>'],[[6],[[7],[3,'tradeRecords']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'tradeRecord'])
Z([[7],[3,'tradeRecords']])
Z(z[1])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[6])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'beforeEnter',[[8],'en',[1,'handleBeforeEnter']]],[[8],'leave',[[8],'en',[1,'handleLeave']]]])
Z([3,'slide-up'])
Z([[6],[[7],[3,'tradeRecord']],[3,'show']])
Z([[6],[[7],[3,'tradeRecord']],[3,'avatar']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_81);return __WXML_GLOBAL__.ops_cached.$gwx68_81
}
function gz$gwx68_82(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_82)return __WXML_GLOBAL__.ops_cached.$gwx68_82
__WXML_GLOBAL__.ops_cached.$gwx68_82=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'layer-tip-pop-top'])
Z([[7],[3,'popupStyle']])
Z([1,false])
Z([3,'top'])
Z([[7],[3,'popupVisble']])
Z([[7],[3,'showComp']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-35']])
Z(z[0])
Z([3,'position:absolute;left:0;bottom:16px;height:28px;width:100%;'])
Z([1,true])
Z([3,'contact'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_82);return __WXML_GLOBAL__.ops_cached.$gwx68_82
}
function gz$gwx68_83(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_83)return __WXML_GLOBAL__.ops_cached.$gwx68_83
__WXML_GLOBAL__.ops_cached.$gwx68_83=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_83);return __WXML_GLOBAL__.ops_cached.$gwx68_83
}
function gz$gwx68_84(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_84)return __WXML_GLOBAL__.ops_cached.$gwx68_84
__WXML_GLOBAL__.ops_cached.$gwx68_84=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_84);return __WXML_GLOBAL__.ops_cached.$gwx68_84
}
function gz$gwx68_85(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_85)return __WXML_GLOBAL__.ops_cached.$gwx68_85
__WXML_GLOBAL__.ops_cached.$gwx68_85=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([[8],'tap',[[8],'en',[1,'onCellClick']]])
Z(z[3])
Z(z[0])
Z([3,'#646566'])
Z([3,'margin-right: 8px;'])
Z([[6],[[7],[3,'value']],[3,'icon']])
Z([3,'16px'])
Z([3,'icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_85);return __WXML_GLOBAL__.ops_cached.$gwx68_85
}
function gz$gwx68_86(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_86)return __WXML_GLOBAL__.ops_cached.$gwx68_86
__WXML_GLOBAL__.ops_cached.$gwx68_86=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'contact-cell__block'])
Z([[8],'tap',[[8],'en',[1,'onCellClick']]])
Z([1,true])
Z([3,'联系人'])
Z([3,'contact-cell__title'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_86);return __WXML_GLOBAL__.ops_cached.$gwx68_86
}
function gz$gwx68_87(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_87)return __WXML_GLOBAL__.ops_cached.$gwx68_87
__WXML_GLOBAL__.ops_cached.$gwx68_87=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'coupon-cell__info'])
Z([[8],'tap',[[9],[[8],'en',[1,'onClickInfoIcon']],[[8],'et',[1,'stop']]]])
Z([3,'info-o'])
Z([3,'16px'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_87);return __WXML_GLOBAL__.ops_cached.$gwx68_87
}
function gz$gwx68_88(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_88)return __WXML_GLOBAL__.ops_cached.$gwx68_88
__WXML_GLOBAL__.ops_cached.$gwx68_88=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasGoods']])
Z([1,true])
Z(z[1])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[4])
Z([1,false])
Z([[9],[[8],'input',[[8],'en',[1,'handleChange']]],[[8],'focus',[[8],'en',[1,'handleFocus']]]])
Z([3,'right'])
Z([3,'买家留言'])
Z([1,250])
Z([3,'留言建议提前协商（250字以内）'])
Z([3,'text-align:right'])
Z([3,'75px'])
Z([3,'textarea'])
Z([[6],[[7],[3,'order']],[3,'buyerMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_88);return __WXML_GLOBAL__.ops_cached.$gwx68_88
}
function gz$gwx68_89(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_89)return __WXML_GLOBAL__.ops_cached.$gwx68_89
__WXML_GLOBAL__.ops_cached.$gwx68_89=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,'sku-order-collapse-item'])
Z([[2,'!'],[[7],[3,'expanded']]])
Z([[7],[3,'useDefaultHeader']])
Z([[7],[3,'arrowDirection']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[6],[[7],[3,'classes']],[3,'title']])
Z([[7],[3,'clickable']])
Z([3,'sku-order-collapse-header'])
Z([[7],[3,'customStyle']])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[7],[3,'icon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'label']])
Z([[7],[3,'required']])
Z([3,'t-cell__right-icon'])
Z([[7],[3,'size']])
Z([[7],[3,'title']])
Z([[7],[3,'titleWidth']])
Z([3,'right-icon'])
Z(z[21])
Z([3,'title'])
Z(z[23])
Z([3,'cell-value'])
Z(z[5])
Z([3,'no-decrease-header'])
Z(z[12])
Z(z[27])
Z(z[4])
Z([3,'margin-left: 4px'])
Z([3,'arrow-down'])
Z([3,'12px'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_89);return __WXML_GLOBAL__.ops_cached.$gwx68_89
}
function gz$gwx68_90(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_90)return __WXML_GLOBAL__.ops_cached.$gwx68_90
__WXML_GLOBAL__.ops_cached.$gwx68_90=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWarning']])
Z([[7],[3,'showCashier']])
Z([3,'_tic'])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-45']])
Z([[7],[3,'amount']])
Z(z[2])
Z([3,'_p'])
Z(z[7])
Z(z[7])
Z(z[7])
Z([3,'sku_goods_buy'])
Z([[9],[[9],[[9],[[8],'change',[[8],'en',[1,'onPayChange']]],[[8],'paySuccess',[[8],'en',[1,'onPaySuccess']]]],[[8],'error',[[8],'en',[1,'onPayError']]]],[[8],'navigate',[[8],'en',[1,'onPayNavigate']]]])
Z([[7],[3,'skuExcludePayTools']])
Z([[7],[3,'skuHeight']])
Z([3,'b7-47'])
Z([[2,'?:'],[[7],[3,'amount']],[1,''],[1,'display: none;']])
Z([[6],[[7],[3,'theme']],[3,'general']])
Z([[7],[3,'goodsAlias']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-7']])
Z(z[5])
Z(z[2])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'b28-18'])
Z(z[16])
Z(z[17])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx68_90);return __WXML_GLOBAL__.ops_cached.$gwx68_90
}
function gz$gwx68_91(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_91)return __WXML_GLOBAL__.ops_cached.$gwx68_91
__WXML_GLOBAL__.ops_cached.$gwx68_91=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-order-block-main'])
Z([[2,'!'],[[7],[3,'isOrderPrepared']]])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-45']])
Z(z[2])
Z([[7],[3,'buttonStyle']])
Z([3,'b7-61'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-7']])
Z(z[2])
Z(z[5])
Z([3,'b28-13'])
Z(z[2])
Z(z[3])
Z([[7],[3,'orderPromotions']])
Z(z[2])
Z([3,'_p'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'closeActivity']]])
Z(z[6])
Z([[7],[3,'showList']])
Z([[7],[3,'theme']])
Z(z[7])
Z(z[13])
Z(z[2])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[10])
Z(z[19])
Z(z[20])
Z(z[2])
Z(z[15])
Z([[8],'close',[[8],'en',[1,'closeCoupon']]])
Z([[7],[3,'showDialog']])
Z([3,'优惠券说明'])
Z([3,'normal'])
Z([3,'loading'])
Z([[7],[3,'isLoading']])
Z(z[2])
Z([[6],[[7],[3,'styles']],[3,'overlay']])
Z(z[37])
Z([1,1000])
Z(z[37])
Z(z[2])
Z([3,'#323233'])
Z([[6],[[7],[3,'styles']],[3,'loading']])
Z([3,'16px'])
Z([3,'circular'])
Z(z[2])
Z(z[15])
Z([3,'behavior'])
Z([[8],'behaviorDidMount',[[8],'en',[1,'behaviorDidMount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_91);return __WXML_GLOBAL__.ops_cached.$gwx68_91
}
function gz$gwx68_92(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_92)return __WXML_GLOBAL__.ops_cached.$gwx68_92
__WXML_GLOBAL__.ops_cached.$gwx68_92=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'isPhysical']],[[7],[3,'isVirtualTicket']]])
Z([3,'sku-order-contact-info'])
Z([3,'_tic'])
Z([[7],[3,'isPhysical']])
Z(z[2])
Z([3,'_p'])
Z([[8],'cellClick',[[8],'en',[1,'onCellClick']]])
Z([[7],[3,'selectedItem']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-45']])
Z(z[2])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[5])
Z([[9],[[9],[[8],'select',[1,true]],[[8],'edit',[1,true]]],[[8],'add',[1,true]]])
Z([[7],[3,'customStyle']])
Z([[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onListClose']]],[[8],'select',[[8],'en',[1,'onListSelect']]]],[[8],'edit',[[8],'en',[1,'onListEdit']]]],[[8],'add',[[8],'en',[1,'onListEdit']]]])
Z([3,'b7-59'])
Z([[7],[3,'show']])
Z(z[2])
Z([[7],[3,'isVirtualTicket']])
Z(z[2])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[2])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'选择联系人'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_92);return __WXML_GLOBAL__.ops_cached.$gwx68_92
}
function gz$gwx68_93(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_93)return __WXML_GLOBAL__.ops_cached.$gwx68_93
__WXML_GLOBAL__.ops_cached.$gwx68_93=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isOrderPrepared']],[[7],[3,'hasGoods']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[8],'expanded',[[8],'en',[1,'onExpanded']]])
Z([[7],[3,'display']])
Z([[7],[3,'goods']])
Z([[7],[3,'orderPayment']])
Z([[7],[3,'showDecreaseAmount']])
Z(z[8])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-45']])
Z(z[1])
Z([3,'sku-order-cell'])
Z(z[3])
Z([3,'b7-61'])
Z([1,true])
Z(z[1])
Z(z[2])
Z([[8],'tap',[[8],'en',[1,'onCouponCellTitleClick']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-7']])
Z(z[1])
Z(z[13])
Z(z[3])
Z([3,'b28-13'])
Z(z[16])
Z(z[1])
Z(z[2])
Z(z[19])
Z(z[1])
Z(z[11])
Z(z[1])
Z(z[2])
Z(z[13])
Z([[7],[3,'customStyle']])
Z([[8],'showActivityList',[[8],'en',[1,'onShowActivityList']]])
Z(z[16])
Z(z[15])
Z(z[20])
Z(z[1])
Z(z[2])
Z(z[13])
Z(z[34])
Z(z[35])
Z(z[16])
Z(z[24])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[13])
Z([[9],[[8],'change',[[8],'en',[1,'onInputMessageChange']]],[[8],'focus',[[8],'en',[1,'onInputMessageClick']]]])
Z(z[6])
Z([[7],[3,'order']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_93);return __WXML_GLOBAL__.ops_cached.$gwx68_93
}
function gz$gwx68_94(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_94)return __WXML_GLOBAL__.ops_cached.$gwx68_94
__WXML_GLOBAL__.ops_cached.$gwx68_94=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[3,'pay-btn-order '],[[2,'?:'],[[7],[3,'isDisabled']],[1,'btn-disable'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onPay']]])
Z([[7],[3,'btnStyle']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isSelectedSkuComb']],[[2,'!'],[[7],[3,'isPriorUse']]]],[[2,'!'],[[7],[3,'isOrderWarning']]]],[[2,'!'],[[7],[3,'isFirstOpen']]]])
Z([[7],[3,'freight']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_94);return __WXML_GLOBAL__.ops_cached.$gwx68_94
}
function gz$gwx68_95(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_95)return __WXML_GLOBAL__.ops_cached.$gwx68_95
__WXML_GLOBAL__.ops_cached.$gwx68_95=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'supportSkuDirectOrder']])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'sku-order-popup'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z(z[4])
Z([[7],[3,'show']])
Z([3,'sku-order-container'])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-45']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-7']]])
Z(z[2])
Z(z[3])
Z([[8],'reHeight',[[8],'en',[1,'calculateSkuHeight']]])
Z([[7],[3,'rmId']])
Z([[7],[3,'skuHeight']])
Z([3,'sku-header'])
Z(z[2])
Z(z[3])
Z([[8],'preview',[[8],'en',[1,'onPreview']]])
Z([[7],[3,'headerOpt']])
Z([3,'sku-header__goods-info'])
Z(z[2])
Z(z[22])
Z([[6],[[7],[3,'estimatePriceOpt']],[3,'show']])
Z(z[2])
Z([[7],[3,'estimatePriceOpt']])
Z(z[2])
Z(z[3])
Z([[8],'change',[[8],'en',[1,'onStepperChange']]])
Z([[7],[3,'orderStepper']])
Z([3,'sku-body'])
Z([[6],[[7],[3,'sellingPointOpt']],[3,'show']])
Z(z[2])
Z([[7],[3,'sellingPointOpt']])
Z([[6],[[7],[3,'rowOpt']],[3,'show']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'preview',[[8],'en',[1,'onPreview']]],[[8],'select',[[8],'en',[1,'onSelect']]]])
Z([[7],[3,'rowOpt']])
Z([[7],[3,'selected']])
Z(z[12])
Z(z[2])
Z(z[3])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-45']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'change',[[8],'en',[1,'setPrivacyBill']]],[[8],'openPopup',[[8],'en',[1,'onOpenPopup']]]])
Z(z[4])
Z([[6],[[7],[3,'display']],[3,'isOpenPrivacyWaybill']])
Z(z[4])
Z([3,'b7-67'])
Z(z[12])
Z(z[2])
Z(z[3])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[12])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'change',[[8],'en',[1,'setBookKey']]],[[8],'pay',[[8],'en',[1,'onBtnPay']]]])
Z([[7],[3,'payBtnOpt']])
Z(z[16])
Z(z[12])
Z(z[2])
Z(z[16])
Z(z[17])
Z(z[50])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onClosePrivacyBillRulePopup']]])
Z([[7],[3,'themeColors']])
Z([[7],[3,'showPrivacyBillRulePopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_95);return __WXML_GLOBAL__.ops_cached.$gwx68_95
}
function gz$gwx68_96(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_96)return __WXML_GLOBAL__.ops_cached.$gwx68_96
__WXML_GLOBAL__.ops_cached.$gwx68_96=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'privacy-bill-popup'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[2])
Z(z[2])
Z([[7],[3,'value']])
Z([1,101])
Z([[7],[3,'loading']])
Z(z[0])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'content']]])
Z([3,'privacy-bill-popup__content'])
Z([3,'index'])
Z([3,'c'])
Z([[6],[[7],[3,'content']],[3,'content']])
Z(z[14])
Z([[6],[[7],[3,'c']],[3,'subTitle']])
Z(z[0])
Z(z[1])
Z(z[2])
Z([3,'privacy-bill-popup__button'])
Z([[6],[[7],[3,'themeColors']],[1,'general']])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx68_96);return __WXML_GLOBAL__.ops_cached.$gwx68_96
}
function gz$gwx68_97(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_97)return __WXML_GLOBAL__.ops_cached.$gwx68_97
__WXML_GLOBAL__.ops_cached.$gwx68_97=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpened']])
Z([a,[3,'privacy-bill-block '],[[7],[3,'classes']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'privacy-bill'])
Z([1,true])
Z([[8],'tap',[[8],'en',[1,'toggle']]])
Z([3,'隐藏收件人真实手机号，保护隐私'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'isPayPage']],[[7],[3,'isOrderDetailPage']]],[1,'gray'],[1,'']])
Z([3,'title'])
Z(z[2])
Z(z[3])
Z([3,'#969799'])
Z([[8],'tap',[[9],[[8],'en',[1,'onOpenPopup']],[[8],'et',[1,'stop']]]])
Z([3,'info-o'])
Z([[2,'||'],[[7],[3,'isGoodsDetailPage']],[[7],[3,'isOrderPage']]])
Z(z[2])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'checkboxRefs'])
Z([3,'right-icon'])
Z([[7],[3,'checked']])
Z(z[2])
Z([[2,'!'],[[2,'&&'],[[7],[3,'isGoodsDetailPage']],[[7],[3,'isSkuOrder']]]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-67']],[[2,'==='],[[7],[3,'rmId']],[1,'b15-59']]],[[2,'==='],[[7],[3,'rmId']],[1,'b31-37']]],[[2,'==='],[[7],[3,'rmId']],[1,'b29-42']]])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onClosePopup']]])
Z([[7],[3,'themeColors']])
Z([[7],[3,'showRulePopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_97);return __WXML_GLOBAL__.ops_cached.$gwx68_97
}
function gz$gwx68_98(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_98)return __WXML_GLOBAL__.ops_cached.$gwx68_98
__WXML_GLOBAL__.ops_cached.$gwx68_98=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-item'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'address-item__cell'])
Z([[8],'tap',[[8],'en',[1,'onSelect']]])
Z([3,'address-item__value'])
Z([[7],[3,'switchable']])
Z(z[1])
Z([3,'var(--main-bg, #323233)'])
Z([[7],[3,'inactive']])
Z([3,'16px'])
Z([3,'address-item__radio-label'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'value']])
Z([a,[3,'address-item__name '],[[2,'?:'],[[7],[3,'inactive']],[1,'address-item__inactive'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z(z[1])
Z([[2,'?:'],[[6],[[7],[3,'themeTag']],[3,'plain']],[1,'var(--tag-bg)'],[1,'var(--main-bg, #f2f2ff)']])
Z([3,'address-item__tag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[20])
Z([1,true])
Z([[2,'?:'],[[6],[[7],[3,'themeTag']],[3,'plain']],[1,'var(--tag-text)'],[1,'#fff']])
Z([[6],[[7],[3,'item']],[3,'label']])
Z(z[1])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[20])
Z(z[22])
Z(z[23])
Z([a,z[15][1],z[15][2]])
Z(z[16])
Z(z[1])
Z([3,'var(--main-bg, #f2f2ff)'])
Z(z[19])
Z(z[22])
Z([3,'#fff'])
Z([3,'danger'])
Z(z[24])
Z(z[1])
Z([3,'address-item__tag-root'])
Z([3,'var(--tag-bg, #f2f2ff)'])
Z(z[19])
Z(z[22])
Z([3,'var(--tag-text, #323233)'])
Z(z[1])
Z(z[2])
Z([3,'address-item__edit'])
Z([[8],'tap',[[9],[[8],'en',[1,'onEdit']],[[8],'et',[1,'stop']]]])
Z([3,'edit'])
Z([3,'right-icon'])
Z([[7],[3,'showPoiPrompt']])
Z(z[2])
Z([a,[1,'address-item__tip'],[3,' '],[[2,'?:'],[[7],[3,'switchable']],[1,'address-item__tip--switchable'],[1,'']]])
Z(z[50])
Z(z[1])
Z([3,'address-item__tip__icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_98);return __WXML_GLOBAL__.ops_cached.$gwx68_98
}
function gz$gwx68_99(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_99)return __WXML_GLOBAL__.ops_cached.$gwx68_99
__WXML_GLOBAL__.ops_cached.$gwx68_99=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'var(--main-text, #fff)'])
Z([[7],[3,'addText']])
Z([1,false])
Z([3,'var(--main-bg, #323233)'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onEdit']]]])
Z([1,true])
Z([[7],[3,'overlayStyle']])
Z([3,'address-list-popup'])
Z([[7],[3,'show']])
Z(z[9])
Z([[7],[3,'title']])
Z([3,'address-list-popup-content'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-59']])
Z(z[0])
Z(z[1])
Z([[8],'save',[[8],'en',[1,'onPlatformAddressSave']]])
Z([[7],[3,'rmId']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'formattedActiveList']])
Z(z[21])
Z(z[16])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'select',[[9],[[8],'en',[1,'onSelect']],[[8],'args',[[4],[[5],[[5],[[7],[3,'index']]],[[7],[3,'item']]]]]]],[[8],'edit',[[8],'en',[1,'onEdit']]]])
Z([[7],[3,'forcePoiSelect']])
Z([[7],[3,'item']])
Z(z[20])
Z([[7],[3,'switchable']])
Z([[7],[3,'themeColors']])
Z([[7],[3,'addressId']])
Z([[2,'>'],[[6],[[7],[3,'formattedInactiveList']],[3,'length']],[1,0]])
Z(z[22])
Z([[7],[3,'formattedInactiveList']])
Z([3,'id'])
Z(z[16])
Z(z[0])
Z(z[1])
Z([[8],'edit',[[8],'en',[1,'onEdit']]])
Z(z[9])
Z(z[31])
Z(z[20])
Z(z[33])
Z(z[34])
Z(z[35])
})(__WXML_GLOBAL__.ops_cached.$gwx68_99);return __WXML_GLOBAL__.ops_cached.$gwx68_99
}
function gz$gwx68_100(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_100)return __WXML_GLOBAL__.ops_cached.$gwx68_100
__WXML_GLOBAL__.ops_cached.$gwx68_100=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'var(--main-text, #fff)'])
Z([[7],[3,'addText']])
Z([1,false])
Z([3,'var(--main-bg, #323233)'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onAdd']]]])
Z([1,true])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'show']])
Z([[2,'||'],[[7],[3,'title']],[1,'选择提货人']])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'id'])
Z(z[0])
Z(z[1])
Z(z[5])
Z(z[9])
Z([3,'t-contact-list__item'])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelect']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'t-contact-list__item-value'])
Z(z[0])
Z(z[1])
Z([3,'t-contact-list__edit'])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'onEdit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'edit'])
Z([3,'icon'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isDefault']],[[7],[3,'defaultTagText']]])
Z(z[0])
Z([3,'t-contact-list__item-tag-root'])
Z([3,'var(--tag-bg, #f2f2ff)'])
Z([3,'t-contact-list__item-tag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[34])
Z([3,'var(--tag-text, #fff)'])
Z(z[0])
Z(z[6])
Z([3,'t-contact-list__radio'])
Z([3,'16px'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'right-icon'])
Z([[7],[3,'selectedId']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_100);return __WXML_GLOBAL__.ops_cached.$gwx68_100
}
function gz$gwx68_101(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_101)return __WXML_GLOBAL__.ops_cached.$gwx68_101
__WXML_GLOBAL__.ops_cached.$gwx68_101=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'cloudData']],[3,'displayConfig']],[3,'isShowWechatAddress']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'wechat-address__cell'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z(z[4])
Z([3,'获取微信收货地址'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_101);return __WXML_GLOBAL__.ops_cached.$gwx68_101
}
function gz$gwx68_102(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_102)return __WXML_GLOBAL__.ops_cached.$gwx68_102
__WXML_GLOBAL__.ops_cached.$gwx68_102=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_102);return __WXML_GLOBAL__.ops_cached.$gwx68_102
}
function gz$gwx68_103(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_103)return __WXML_GLOBAL__.ops_cached.$gwx68_103
__WXML_GLOBAL__.ops_cached.$gwx68_103=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'evaluate']],[[2,'>'],[[6],[[7],[3,'evaluate']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx68_103);return __WXML_GLOBAL__.ops_cached.$gwx68_103
}
function gz$gwx68_104(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_104)return __WXML_GLOBAL__.ops_cached.$gwx68_104
__WXML_GLOBAL__.ops_cached.$gwx68_104=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'text']])
Z(z[0])
Z([3,'order-pay-prompt-expire-tip__item'])
Z([[2,'==='],[1,'${field1}'],[[7],[3,'item']]])
Z([[2,'==='],[1,'${field2}'],[[7],[3,'item']]])
Z([[2,'==='],[1,'${expireTime}'],[[7],[3,'item']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'order-pay-prompt-expire-tip__countdown'])
Z([[8],'change',[[8],'en',[1,'onChangeTime']]])
Z([[7],[3,'remianingSeconds']])
Z([1,true])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx68_104);return __WXML_GLOBAL__.ops_cached.$gwx68_104
}
function gz$gwx68_105(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_105)return __WXML_GLOBAL__.ops_cached.$gwx68_105
__WXML_GLOBAL__.ops_cached.$gwx68_105=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-pay-prompt-goods__container o-private '],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'prompt']],[3,'goods']],[3,'length']],[1,1]],[1,'order-pay-prompt-goods__container_single'],[1,'order-pay-prompt-goods__container_multi']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'prompt']],[3,'goods']],[3,'length']],[1,1]])
Z([3,'_p'])
Z([3,'template'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'order-pay-prompt-goods__body'])
Z([3,'_tic'])
Z([3,'order-pay-prompt-goods__name'])
Z(z[6])
Z([[6],[[7],[3,'prompt']],[3,'payPrice']])
Z(z[3])
Z(z[6])
Z([3,'#999999'])
Z([3,'arrow'])
Z(z[6])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx68_105);return __WXML_GLOBAL__.ops_cached.$gwx68_105
}
function gz$gwx68_106(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_106)return __WXML_GLOBAL__.ops_cached.$gwx68_106
__WXML_GLOBAL__.ops_cached.$gwx68_106=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([1,false])
Z([3,'order-pay-prompt'])
Z([[7],[3,'innerShow']])
Z(z[1])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[6],[[7],[3,'promptData']],[3,'descTemplate']])
Z([[7],[3,'formatThemeColors']])
Z(z[1])
Z([[6],[[7],[3,'promptData']],[3,'evaluateList']])
Z(z[9])
Z(z[1])
Z(z[6])
Z([3,'order-pay-prompt__goods'])
Z([[8],'tap',[[8],'en',[1,'toPay']]])
Z([[6],[[7],[3,'promptData']],[3,'goods']])
Z([[7],[3,'promptData']])
Z(z[1])
Z(z[6])
Z([1,true])
Z([[6],[[7],[3,'formatThemeColors']],[1,'main-bg']])
Z([3,'order-pay-prompt__button'])
Z([3,'width: 100%;'])
Z(z[16])
Z(z[21])
Z([3,'width: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_106);return __WXML_GLOBAL__.ops_cached.$gwx68_106
}
function gz$gwx68_107(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_107)return __WXML_GLOBAL__.ops_cached.$gwx68_107
__WXML_GLOBAL__.ops_cached.$gwx68_107=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z([1,false])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onConfirm']]]])
Z([[7],[3,'show']])
Z(z[4])
Z(z[4])
Z([[6],[[7],[3,'displayData']],[3,'title']])
Z([1,true])
Z([3,'order-keep__container'])
Z([3,'order-keep__items'])
Z([[2,'==='],[[7],[3,'type']],[1,'FORMAT']])
Z(z[13])
Z([3,'order-keep__text'])
Z([[6],[[7],[3,'format']],[3,'prefix']])
Z([[6],[[7],[3,'format']],[3,'value']])
Z([[6],[[7],[3,'format']],[3,'suffix']])
Z([[2,'==='],[[7],[3,'type']],[1,'PLAIN_TEXT']])
Z([[7],[3,'hint']])
Z([[2,'==='],[[7],[3,'type']],[1,'COUPON']])
Z([3,'order-keep__coupon--block'])
Z(z[20])
Z([[7],[3,'loading']])
Z(z[1])
Z([[7],[3,'hasCoupon']])
Z([[2,'==='],[[7],[3,'type']],[1,'TAG_LIST']])
Z(z[20])
Z([[6],[[7],[3,'tags']],[3,'length']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tags']])
Z(z[30])
Z(z[1])
Z([[7],[3,'tagBgColor']])
Z([3,'order-keep__tag'])
Z(z[10])
Z(z[1])
Z(z[2])
Z([[7],[3,'mainBg']])
Z([3,'order-keep__button--continue'])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z(z[10])
Z([[7],[3,'mainText']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_107);return __WXML_GLOBAL__.ops_cached.$gwx68_107
}
function gz$gwx68_108(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_108)return __WXML_GLOBAL__.ops_cached.$gwx68_108
__WXML_GLOBAL__.ops_cached.$gwx68_108=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onConfirm']]]])
Z([[7],[3,'displayData']])
Z([[7],[3,'showOrderkeep']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_108);return __WXML_GLOBAL__.ops_cached.$gwx68_108
}
function gz$gwx68_109(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_109)return __WXML_GLOBAL__.ops_cached.$gwx68_109
__WXML_GLOBAL__.ops_cached.$gwx68_109=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'order-core-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_109);return __WXML_GLOBAL__.ops_cached.$gwx68_109
}
__WXML_GLOBAL__.ops_set.$gwx68=z;
__WXML_GLOBAL__.ops_init.$gwx68=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/goods-minor/@y-open/vt/dist/empty/index.wxml','./packages/goods-minor/@y-open/vt/dist/number-keyboard/index.wxml','./packages/goods-minor/@y-open/vt/dist/number-keyboard/key.wxml','./packages/goods-minor/@y-open/vt/dist/tree-select/index.wxml','./packages/goods-minor/@y-open/vt/dist/uploader/index.wxml','./packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.wxml','./packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.wxml','./packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/components/header/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/components/info/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.wxml','./packages/goods-minor/@y/tuc/src/fast-join/index.wxml','./packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.wxml','./packages/goods-minor/@y/tuc/src/join-notice/components/success/index.wxml','./packages/goods-minor/@y/tuc/src/join-notice/index.wxml','./packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.wxml','./packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml','./packages/goods-minor/index.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml','./packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml','./packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.wxml','./packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.wxml','./packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.wxml','./packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml','./packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.wxml','./packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.wxml','./packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml','./packages/goods-minor/rt/sku-order-block-local/components/AddressCell.wxml','./packages/goods-minor/rt/sku-order-block-local/components/ContactCell.wxml','./packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.wxml','./packages/goods-minor/rt/sku-order-block-local/components/MessageCell.wxml','./packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.wxml','./packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.wxml','./packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.wxml','./packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.wxml','./packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.wxml','./packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.wxml','./packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.wxml','./packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.wxml','./packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.wxml','./packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.wxml','./packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.wxml','./packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.wxml','./packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.wxml','./packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.wxml','./packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.wxml','./packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_n('slot')
_rz(z,oD,'name',1,e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var fE=_n('slot')
_rz(z,fE,'name',3,e,s,gg)
_(oB,fE)
var cF=_n('slot')
_(oB,cF)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx68_2()
var oH=_mz(z,'a',['bind:_init',0,'bind:close',1,'customClass',1,'data-t',2,'duration',3,'overlay',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9,'zIndex',10],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',12,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',14,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
}
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'b',['bind:_init',21,'bind:press',1,'class',2,'color',3,'data-t',4,'text',5,'type',6,'wider',7],[],fS,oR,gg)
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,19,xQ,e,s,gg,oP,'key','index','text')
var bO=_v()
_(eN,bO)
if(_oz(z,29,e,s,gg)){bO.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',30,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,31,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'b',['bind:_init',32,'bind:press',1,'class',2,'data-t',3,'large',4,'text',5,'type',6],[],e,s,gg)
_(oX,lY)
}
var aZ=_mz(z,'b',['bind:_init',39,'bind:press',1,'class',2,'color',3,'customStyle',4,'data-t',5,'large',6,'loading',7,'text',8,'type',9],[],e,s,gg)
_(cW,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
_(bO,cW)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(cI,eN)
oJ.wxXCkey=1
_(oH,cI)
_(r,oH)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx68_3()
var e2=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var b3=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,4,e,s,gg)){o4.wxVkey=1
var x5=_mz(z,'a',['bind:_init',5,'customClass',1],[],e,s,gg)
_(o4,x5)
}
else if(_oz(z,7,e,s,gg)){o4.wxVkey=2
}
else if(_oz(z,8,e,s,gg)){o4.wxVkey=3
}
else{o4.wxVkey=4
}
o4.wxXCkey=1
o4.wxXCkey=3
_(e2,b3)
_(r,e2)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx68_4()
var f7=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var c8=_n('slot')
_rz(z,c8,'name',2,e,s,gg)
_(f7,c8)
var h9=_v()
_(f7,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'view',['bind:tap',6,'class',1,'data-t',2],[],oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,9,oBB,cAB,gg)){eFB.wxVkey=1
var bGB=_mz(z,'a',['bind:_init',10,'class',1,'name',2,'size',3],[],oBB,cAB,gg)
_(eFB,bGB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
_(lCB,tEB)
return lCB
}
h9.wxXCkey=4
_2z(z,4,o0,e,s,gg,h9,'item','index','id')
_(r,f7)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx68_5()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,2,e,s,gg)){oJB.wxVkey=1
var cLB=_v()
_(oJB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_mz(z,'view',['bind:tap',7,'class',1,'data-t',2],[],cOB,oNB,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,10,cOB,oNB,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,11,cOB,oNB,gg)){eTB.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',12,cOB,oNB,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,13,cOB,oNB,gg)){xWB.wxVkey=1
var fYB=_mz(z,'a',['bind:_init',14,'class',1,'name',2],[],cOB,oNB,gg)
_(xWB,fYB)
}
else{xWB.wxVkey=2
var cZB=_mz(z,'b',['bind:_init',17,'customClass',1],[],cOB,oNB,gg)
_(xWB,cZB)
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,19,cOB,oNB,gg)){oXB.wxVkey=1
}
xWB.wxXCkey=1
xWB.wxXCkey=3
xWB.wxXCkey=3
oXB.wxXCkey=1
_(eTB,oVB)
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,20,cOB,oNB,gg)){bUB.wxVkey=1
var h1B=_mz(z,'view',['bind:tap',21,'class',1,'data-t',2],[],cOB,oNB,gg)
var o2B=_mz(z,'a',['bind:_init',24,'class',1,'name',2],[],cOB,oNB,gg)
_(h1B,o2B)
_(bUB,h1B)
}
tSB.wxXCkey=1
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
bUB.wxXCkey=3
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=4
_2z(z,5,hMB,e,s,gg,cLB,'item','index','index')
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,28,e,s,gg)){fKB.wxVkey=1
var o4B=_mz(z,'view',['bind:tap',29,'class',1,'data-t',2],[],e,s,gg)
var l5B=_n('slot')
_(o4B,l5B)
_(fKB,o4B)
var c3B=_v()
_(fKB,c3B)
if(_oz(z,32,e,s,gg)){c3B.wxVkey=1
var a6B=_mz(z,'view',['bind:tap',33,'class',1,'data-t',2,'style',3],[],e,s,gg)
var e8B=_mz(z,'a',['bind:_init',37,'class',1,'name',2],[],e,s,gg)
_(a6B,e8B)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,40,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(c3B,a6B)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
}
oJB.wxXCkey=1
oJB.wxXCkey=3
fKB.wxXCkey=1
fKB.wxXCkey=3
_(r,xIB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx68_6()
var o0B=_mz(z,'b',['bind:_init',0,'bind:before-enter',1,'bind:close',1,'closeOnClickOverlay',2,'closeable',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',11,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,12,e,s,gg)){oBC.wxVkey=1
}
var fCC=_mz(z,'a',['bind:_init',13,'bind:tap',1,'block',2,'class',3,'color',4,'data-t',5,'disabled',6,'round',7,'type',8],[],e,s,gg)
_(xAC,fCC)
var cDC=_mz(z,'c',['bind:_init',22,'bind:delete',1,'bind:input',2,'data-t',3,'overlay',4,'show',5],[],e,s,gg)
_(xAC,cDC)
oBC.wxXCkey=1
_(o0B,xAC)
_(r,o0B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx68_7()
var oFC=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',10,e,s,gg)
var oHC=_mz(z,'c',['accept',11,'bind:_init',1,'bind:after-read',2,'bind:delete',3,'data-t',4,'fileList',5,'maxCount',6,'previewFullImage',7,'previewImage',8,'uploadIcon',9],[],e,s,gg)
_(cGC,oHC)
var lIC=_mz(z,'a',['bind:_init',21,'bind:tap',1,'block',2,'color',3,'data-t',4,'disabled',5,'round',6,'type',7],[],e,s,gg)
_(cGC,lIC)
_(oFC,cGC)
_(r,oFC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx68_8()
var tKC=_v()
_(r,tKC)
if(_oz(z,0,e,s,gg)){tKC.wxVkey=1
var eLC=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var bMC=_mz(z,'a',['bind:_init',4,'customClass',1,'iconSize',2,'value',3],[],e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx68_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx68_10()
var oPC=_v()
_(r,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_n('view')
var lWC=_v()
_(oVC,lWC)
if(_oz(z,4,hSC,cRC,gg)){lWC.wxVkey=1
var c6C=_mz(z,'b',['bind:_init',5,'item',1],[],hSC,cRC,gg)
_(lWC,c6C)
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,7,hSC,cRC,gg)){aXC.wxVkey=1
var h7C=_mz(z,'c',['bind:_init',8,'bind:onChange',1,'data-t',2,'inputType',3,'item',4],[],hSC,cRC,gg)
_(aXC,h7C)
}
var tYC=_v()
_(oVC,tYC)
if(_oz(z,13,hSC,cRC,gg)){tYC.wxVkey=1
var o8C=_mz(z,'c',['bind:_init',14,'bind:onChange',1,'data-t',2,'inputType',3,'item',4],[],hSC,cRC,gg)
_(tYC,o8C)
}
var eZC=_v()
_(oVC,eZC)
if(_oz(z,19,hSC,cRC,gg)){eZC.wxVkey=1
var c9C=_mz(z,'d',['bind:_init',20,'bind:onChange',1,'bind:withSwitchOtherPopup',2,'data-t',3,'item',4],[],hSC,cRC,gg)
_(eZC,c9C)
}
var b1C=_v()
_(oVC,b1C)
if(_oz(z,25,hSC,cRC,gg)){b1C.wxVkey=1
var o0C=_mz(z,'e',['bind:_init',26,'bind:onChange',1,'bind:withSwitchOtherPopup',2,'data-t',3,'item',4],[],hSC,cRC,gg)
_(b1C,o0C)
}
var o2C=_v()
_(oVC,o2C)
if(_oz(z,31,hSC,cRC,gg)){o2C.wxVkey=1
var lAD=_mz(z,'f',['bind:_init',32,'bind:onChange',1,'bind:withSwitchOtherPopup',2,'data-t',3,'item',4],[],hSC,cRC,gg)
_(o2C,lAD)
}
var x3C=_v()
_(oVC,x3C)
if(_oz(z,37,hSC,cRC,gg)){x3C.wxVkey=1
var aBD=_mz(z,'a',['bind:_init',38,'bind:onChange',1,'data-t',2,'item',3],[],hSC,cRC,gg)
_(x3C,aBD)
}
var o4C=_v()
_(oVC,o4C)
if(_oz(z,42,hSC,cRC,gg)){o4C.wxVkey=1
var tCD=_mz(z,'g',['bind:_init',43,'bind:onChange',1,'bind:withSwitchOtherPopup',2,'data-t',3,'item',4],[],hSC,cRC,gg)
_(o4C,tCD)
}
var f5C=_v()
_(oVC,f5C)
if(_oz(z,48,hSC,cRC,gg)){f5C.wxVkey=1
var eDD=_mz(z,'h',['bind:_init',49,'bind:onChange',1,'bind:withSwitchOtherPopup',2,'data-t',3,'item',4],[],hSC,cRC,gg)
_(f5C,eDD)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
o2C.wxXCkey=3
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
_(oTC,oVC)
return oTC
}
oPC.wxXCkey=4
_2z(z,2,fQC,e,s,gg,oPC,'item','index','index')
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx68_11()
var oFD=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customClass',1,'data-t',2],[],e,s,gg)
_(r,oFD)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx68_12()
var oHD=_mz(z,'a',['bind:_init',0,'bind:after-read',1,'data-t',1,'fileList',2,'maxCount',3,'previewFullImage',4],[],e,s,gg)
_(r,oHD)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx68_13()
var cJD=_mz(z,'a',['bind:_init',0,'bind:close',1,'data-t',1,'position',2,'show',3,'zIndex',4],[],e,s,gg)
var hKD=_mz(z,'b',['bind:_init',6,'bind:cancel',1,'bind:confirm',2,'bind:input',3,'data-t',4,'formatter',5,'maxDate',6,'minDate',7,'type',8,'value',9],[],e,s,gg)
_(cJD,hKD)
_(r,cJD)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx68_14()
var cMD=_mz(z,'a',['actions',0,'bind:_init',1,'bind:cancel',1,'bind:close',2,'bind:select',3,'cancelText',4,'data-t',5,'show',6,'zIndex',7],[],e,s,gg)
_(r,cMD)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx68_15()
var lOD=_mz(z,'a',['alwaysEmbed',0,'bind:_init',1,'bind:change',1,'border',2,'center',3,'class',4,'data-t',5,'inputClass',6,'placeholder',7,'type',8,'value',9],[],e,s,gg)
_(r,lOD)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx68_16()
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx68_17()
var eRD=_mz(z,'a',['bind:_init',0,'bind:close',1,'data-t',1,'show',2,'title',3,'zIndex',4],[],e,s,gg)
var bSD=_mz(z,'b',['bind:_init',6,'customClass',1],[],e,s,gg)
var oTD=_v()
_(bSD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_mz(z,'c',['bind:_init',11,'bind:tap',1,'data-t',2,'title',3,'valueClass',4],[],fWD,oVD,gg)
var c1D=_mz(z,'d',['bind:_init',16,'customClass',1,'value',2],[],fWD,oVD,gg)
_(oZD,c1D)
_(cXD,oZD)
return cXD
}
oTD.wxXCkey=4
_2z(z,9,xUD,e,s,gg,oTD,'selectItem','index','value')
_(eRD,bSD)
_(r,eRD)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx68_18()
var l3D=_mz(z,'a',['bind:_init',0,'bind:close',1,'data-t',1,'position',2,'show',3,'zIndex',4],[],e,s,gg)
var a4D=_mz(z,'b',['areaList',6,'bind:_init',1,'bind:cancel',2,'bind:confirm',3,'data-t',4,'value',5],[],e,s,gg)
_(l3D,a4D)
_(r,l3D)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx68_19()
var e6D=_mz(z,'a',['bind:_init',0,'bind:close',1,'data-t',1,'show',2,'title',3,'zIndex',4],[],e,s,gg)
var b7D=_mz(z,'b',['bind:_init',6,'customClass',1],[],e,s,gg)
var o8D=_v()
_(b7D,o8D)
var x9D=function(fAE,o0D,cBE,gg){
var oDE=_mz(z,'c',['bind:_init',11,'bind:tap',1,'data-t',2,'title',3,'valueClass',4],[],fAE,o0D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,16,fAE,o0D,gg)){cEE.wxVkey=1
var oFE=_mz(z,'d',['bind:_init',17,'name',1],[],fAE,o0D,gg)
_(cEE,oFE)
}
cEE.wxXCkey=1
cEE.wxXCkey=3
_(cBE,oDE)
return cBE
}
o8D.wxXCkey=4
_2z(z,9,x9D,e,s,gg,o8D,'selectItem','index','value')
_(e6D,b7D)
_(r,e6D)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx68_20()
var aHE=_n('view')
var tIE=_mz(z,'a',['bind:_init',0,'bind:close',1,'catch:touchmove',1,'closeable',2,'data-t',3,'position',4,'show',5,'zIndex',6],[],e,s,gg)
var eJE=_n('view')
_rz(z,eJE,'class',8,e,s,gg)
var bKE=_n('slot')
_rz(z,bKE,'name',9,e,s,gg)
var oLE=_mz(z,'d',['bind:_init',10,'fastJoinHeaderInfo',1,'shopInfo',2],[],e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
var xME=_mz(z,'e',['attributeInfo',13,'bind:_init',1,'data-ref',2],[],e,s,gg)
_(eJE,xME)
var oNE=_mz(z,'f',['bind:_init',16,'data-ref',1],[],e,s,gg)
_(eJE,oNE)
var fOE=_mz(z,'g',['bind:_init',18,'bind:onSubmit',1,'data-t',2],[],e,s,gg)
_(eJE,fOE)
_(tIE,eJE)
_(aHE,tIE)
var cPE=_mz(z,'c',['bind:_init',21,'data-ref',1],[],e,s,gg)
_(aHE,cPE)
var hQE=_mz(z,'b',['bind:_init',23,'data-ref',1],[],e,s,gg)
_(aHE,hQE)
_(r,aHE)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx68_21()
var cSE=_n('view')
_rz(z,cSE,'class',0,e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,1,e,s,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,2,e,s,gg)){lUE.wxVkey=1
var eXE=_v()
_(lUE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_mz(z,'a',['bind:_init',7,'bind:tap',1,'customClass',2,'data-t',3,'size',4],[],x1E,oZE,gg)
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=4
_2z(z,5,bYE,e,s,gg,eXE,'item','index','index')
}
var aVE=_v()
_(cSE,aVE)
if(_oz(z,12,e,s,gg)){aVE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',13,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,14,e,s,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(h5E,c7E)
if(_oz(z,15,e,s,gg)){c7E.wxVkey=1
var o8E=_n('view')
_rz(z,o8E,'class',16,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,17,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,18,e,s,gg)){a0E.wxVkey=1
}
l9E.wxXCkey=1
a0E.wxXCkey=1
_(c7E,o8E)
}
var tAF=_mz(z,'a',['bind:_init',19,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(h5E,tAF)
o6E.wxXCkey=1
c7E.wxXCkey=1
_(aVE,h5E)
}
var tWE=_v()
_(cSE,tWE)
if(_oz(z,23,e,s,gg)){tWE.wxVkey=1
var eBF=_mz(z,'a',['bind:_init',24,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(tWE,eBF)
}
oTE.wxXCkey=1
lUE.wxXCkey=1
lUE.wxXCkey=3
aVE.wxXCkey=1
aVE.wxXCkey=3
tWE.wxXCkey=1
tWE.wxXCkey=3
_(r,cSE)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx68_22()
var oDF=_n('view')
_rz(z,oDF,'class',0,e,s,gg)
var xEF=_n('view')
_rz(z,xEF,'class',1,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,2,e,s,gg)){oFF.wxVkey=1
var hIF=_mz(z,'b',['bind:_init',3,'customClass',1,'name',2],[],e,s,gg)
_(oFF,hIF)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,6,e,s,gg)){fGF.wxVkey=1
var oJF=_mz(z,'b',['bind:_init',7,'customClass',1,'name',2],[],e,s,gg)
_(fGF,oJF)
}
var cHF=_v()
_(xEF,cHF)
if(_oz(z,10,e,s,gg)){cHF.wxVkey=1
var cKF=_mz(z,'b',['bind:_init',11,'customClass',1,'name',2],[],e,s,gg)
_(cHF,cKF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
_(oDF,xEF)
var oLF=_mz(z,'a',['bind:_init',14,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(oDF,oLF)
_(r,oDF)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx68_23()
var aNF=_n('view')
var tOF=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'show',4],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,6,e,s,gg)){ePF.wxVkey=1
var oRF=_mz(z,'c',['bind:_init',7,'bind:onConfirm',1,'data-t',2,'giftBag',3],[],e,s,gg)
_(ePF,oRF)
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,11,e,s,gg)){bQF.wxVkey=1
var xSF=_mz(z,'d',['bind:_init',12,'levelGapInfo',1,'missionList',2,'mode',3],[],e,s,gg)
_(bQF,xSF)
}
ePF.wxXCkey=1
ePF.wxXCkey=3
bQF.wxXCkey=1
bQF.wxXCkey=3
_(aNF,tOF)
var oTF=_mz(z,'b',['bind:_init',16,'data-ref',1],[],e,s,gg)
_(aNF,oTF)
_(r,aNF)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx68_24()
var cVF=_v()
_(r,cVF)
if(_oz(z,0,e,s,gg)){cVF.wxVkey=1
var hWF=_mz(z,'a',['bind:_init',1,'bind:close',1,'customClass',2,'data-t',3,'round',4,'show',5],[],e,s,gg)
var oXF=_n('slot')
_(hWF,oXF)
var cYF=_mz(z,'b',['bind:_init',7,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'round',6,'textStyle',7,'type',8],[],e,s,gg)
_(hWF,cYF)
_(cVF,hWF)
}
cVF.wxXCkey=1
cVF.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx68_25()
var l1F=_v()
_(r,l1F)
if(_oz(z,0,e,s,gg)){l1F.wxVkey=1
var a2F=_mz(z,'c',['bind:_init',1,'bind:close',1,'customClass',2,'customStyle',3,'data-t',4,'overlayStyle',5,'show',6,'zIndex',7],[],e,s,gg)
var t3F=_n('view')
_rz(z,t3F,'class',9,e,s,gg)
var b5F=_n('view')
_rz(z,b5F,'class',10,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,11,e,s,gg)){o6F.wxVkey=1
}
else{o6F.wxVkey=2
var o8F=_n('slot')
_rz(z,o8F,'name',12,e,s,gg)
_(o6F,o8F)
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,13,e,s,gg)){x7F.wxVkey=1
var f9F=_mz(z,'view',['bind:tap',14,'class',1,'data-t',2],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,17,e,s,gg)){c0F.wxVkey=1
var hAG=_n('slot')
_(c0F,hAG)
}
else{c0F.wxVkey=2
var oBG=_mz(z,'a',['bind:_init',18,'name',1],[],e,s,gg)
_(c0F,oBG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
_(x7F,f9F)
}
o6F.wxXCkey=1
x7F.wxXCkey=1
x7F.wxXCkey=3
_(t3F,b5F)
var cCG=_n('slot')
_(t3F,cCG)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,20,e,s,gg)){e4F.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',21,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,22,e,s,gg)){lEG.wxVkey=1
var aFG=_n('slot')
_rz(z,aFG,'name',23,e,s,gg)
_(lEG,aFG)
}
else{lEG.wxVkey=2
var tGG=_mz(z,'b',['bind:_init',24,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'plain',6,'round',7,'textStyle',8,'type',9],[],e,s,gg)
_(lEG,tGG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
_(e4F,oDG)
}
e4F.wxXCkey=1
e4F.wxXCkey=3
_(a2F,t3F)
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx68_26()
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx68_27()
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx68_28()
var xKG=_mz(z,'c',['bind:_init',0,'bind:tap',1,'data-t',1,'useLabelSlot',2],[],e,s,gg)
var cNG=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var oPG=_mz(z,'a',['bind:_init',7,'channel',1,'customStyle',2,'style',3],[],e,s,gg)
_(cNG,oPG)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,11,e,s,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
_(xKG,cNG)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,12,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(xKG,fMG)
if(_oz(z,13,e,s,gg)){fMG.wxVkey=1
var cQG=_mz(z,'b',['bind:_init',14,'class',1,'color',2,'name',3,'size',4,'slot',5],[],e,s,gg)
_(fMG,cQG)
}
oLG.wxXCkey=1
fMG.wxXCkey=1
fMG.wxXCkey=3
_(r,xKG)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx68_29()
var lSG=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'overlayStyle',3,'position',4,'round',5,'show',6],[],e,s,gg)
var aTG=_v()
_(lSG,aTG)
var tUG=function(bWG,eVG,oXG,gg){
var oZG=_mz(z,'b',['bind:_init',11,'bind:change',1,'channel',2,'data-t',3,'instalment',4,'selected',5,'themeColor',6],[],bWG,eVG,gg)
_(oXG,oZG)
return oXG
}
aTG.wxXCkey=4
_2z(z,9,tUG,e,s,gg,aTG,'channel','index','payChannel')
_(r,lSG)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx68_30()
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx68_31()
var h3G=_mz(z,'b',['bind:_init',0,'closeOnClickOverlay',1,'customClass',1,'round',2,'show',3],[],e,s,gg)
var o4G=_n('view')
_rz(z,o4G,'class',5,e,s,gg)
var c5G=_mz(z,'a',['bind:_init',6,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(o4G,c5G)
var o6G=_n('view')
_rz(z,o6G,'class',12,e,s,gg)
var l7G=_mz(z,'c',['bind:_init',13,'bind:change',1,'class',2,'data-t',3,'focus',4,'password',5,'placeholder',6,'type',7,'value',8],[],e,s,gg)
_(o6G,l7G)
var a8G=_mz(z,'d',['bind:_init',22,'bind:tap',1,'block',2,'class',3,'data-t',4,'size',5,'type',6],[],e,s,gg)
_(o6G,a8G)
_(o4G,o6G)
_(h3G,o4G)
_(r,h3G)
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx68_32()
var e0G=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'closeable',2,'customClass',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var bAH=_n('view')
_rz(z,bAH,'class',11,e,s,gg)
var oBH=_mz(z,'c',['bind:_init',12,'length',1],[],e,s,gg)
_(bAH,oBH)
var xCH=_mz(z,'b',['bind:_init',14,'bind:delete',1,'bind:input',2,'data-t',3,'overlay',4,'show',5],[],e,s,gg)
_(bAH,xCH)
_(e0G,bAH)
_(r,e0G)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx68_33()
var fEH=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var cFH=_n('view')
_rz(z,cFH,'class',2,e,s,gg)
var hGH=_mz(z,'b',['bind:_init',3,'channel',1,'customStyle',2,'scale',3,'style',4],[],e,s,gg)
_(cFH,hGH)
var oHH=_mz(z,'a',['bind:_init',8,'color',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(cFH,oHH)
_(fEH,cFH)
_(r,fEH)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx68_34()
var oJH=_v()
_(r,oJH)
if(_oz(z,0,e,s,gg)){oJH.wxVkey=1
var lKH=_mz(z,'g',['bind:_init',1,'loading',1,'row',2],[],e,s,gg)
var aLH=_n('view')
_rz(z,aLH,'class',4,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,6,e,s,gg)){tMH.wxVkey=1
var eNH=_mz(z,'c',['bind:_init',7,'bind:show-list',1,'channel',2,'data-t',3,'instalment',4],[],e,s,gg)
_(tMH,eNH)
var bOH=_mz(z,'a',['bind:_init',12,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'cancelButtonText',4,'confirmButtonText',5,'data-t',6,'message',7,'show',8,'showCancelButton',9],[],e,s,gg)
_(tMH,bOH)
var oPH=_mz(z,'b',['bind:_init',22,'data-ref',1],[],e,s,gg)
_(tMH,oPH)
var xQH=_mz(z,'e',['bind:_init',24,'bind:change',1,'bind:close',2,'bind:forget',3,'bind:submit',4,'data-t',5,'login',6,'mobile',7,'show',8],[],e,s,gg)
_(tMH,xQH)
var oRH=_mz(z,'f',['bind:_init',33,'bind:close',1,'bind:forget-pass',2,'bind:full',3,'bind:update',4,'data-t',5,'height',6,'overlayStyle',7,'password',8,'show',9],[],e,s,gg)
_(tMH,oRH)
var fSH=_mz(z,'d',['bind:_init',43,'bind:change',1,'bind:close',2,'channels',3,'data-t',4,'height',5,'instalment',6,'selected',7,'show',8,'themeColor',9],[],e,s,gg)
_(tMH,fSH)
}
else{tMH.wxVkey=2
}
tMH.wxXCkey=1
tMH.wxXCkey=3
_(lKH,aLH)
_(oJH,lKH)
}
oJH.wxXCkey=1
oJH.wxXCkey=3
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx68_35()
var hUH=_mz(z,'a',['bind:_init',0,'customClass',1,'position',1,'safeAreaInsetTop',2,'show',3,'zIndex',4],[],e,s,gg)
var oVH=_mz(z,'b',['bind:_init',6,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(hUH,oVH)
_(r,hUH)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx68_36()
var oXH=_v()
_(r,oXH)
if(_oz(z,0,e,s,gg)){oXH.wxVkey=1
var lYH=_n('view')
_rz(z,lYH,'class',1,e,s,gg)
var aZH=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var t1H=_mz(z,'a',['bind:_init',5,'color',1,'name',2,'size',3],[],e,s,gg)
_(aZH,t1H)
var e2H=_mz(z,'a',['bind:_init',9,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(aZH,e2H)
_(lYH,aZH)
var b3H=_mz(z,'b',['bind:_init',14,'bind:close',1,'data-t',2,'isWsc',3,'show',4],[],e,s,gg)
_(lYH,b3H)
_(oXH,lYH)
}
oXH.wxXCkey=1
oXH.wxXCkey=3
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx68_37()
var x5H=_mz(z,'a',['bind:_init',0,'fastJoinHeaderInfo',1,'shopInfo',1],[],e,s,gg)
_(r,x5H)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx68_38()
var f7H=_mz(z,'b',['bind:_init',0,'bind:onUpdateCloseStatus',1,'bind:onUpdateHeadType',1,'bind:onUpdateShopInfo',2,'data-t',3,'launchArgs',4,'show',5,'userInfo',6],[],e,s,gg)
var c8H=_n('view')
_rz(z,c8H,'slot',8,e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,9,e,s,gg)){h9H.wxVkey=1
var o0H=_mz(z,'a',['bind:_init',10,'fastJoinHeaderInfo',1,'rmId',2,'shopInfo',3],[],e,s,gg)
_(h9H,o0H)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
_(f7H,c8H)
_(r,f7H)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx68_39()
var oBI=_n('view')
var lCI=_n('slot')
_(oBI,lCI)
var aDI=_n('slot')
_rz(z,aDI,'name',0,e,s,gg)
_(oBI,aDI)
var tEI=_n('slot')
_rz(z,tEI,'name',1,e,s,gg)
_(oBI,tEI)
_(r,oBI)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx68_40()
var bGI=_v()
_(r,bGI)
if(_oz(z,0,e,s,gg)){bGI.wxVkey=1
var oHI=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,3,e,s,gg)){xII.wxVkey=1
var oJI=_n('view')
var fKI=_v()
_(oJI,fKI)
if(_oz(z,4,e,s,gg)){fKI.wxVkey=1
var oNI=_mz(z,'g',['active',5,'bind:_init',1,'bind:change',2,'color',3,'data-t',4,'navClass',5,'pid',6,'zIndex',7],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
var oPI=function(aRI,lQI,tSI,gg){
var bUI=_mz(z,'h',['bind:_init',16,'name',1,'pid',2,'title',3],[],aRI,lQI,gg)
_(tSI,bUI)
return tSI
}
cOI.wxXCkey=4
_2z(z,14,oPI,e,s,gg,cOI,'tab','index','type')
_(fKI,oNI)
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,20,e,s,gg)){cLI.wxVkey=1
var oVI=_mz(z,'j',['bind:_init',21,'goodsBaseInfo',1,'goodsPriceIntro',2,'haitaoDesc',3,'shopBaseInfo',4],[],e,s,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,27,e,s,gg)){xWI.wxVkey=1
var h1I=_v()
_(xWI,h1I)
if(_oz(z,28,e,s,gg)){h1I.wxVkey=1
var o2I=_mz(z,'c',['bind:_init',29,'rmId',1],[],e,s,gg)
_(h1I,o2I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,32,e,s,gg)){oXI.wxVkey=1
var c3I=_v()
_(oXI,c3I)
if(_oz(z,33,e,s,gg)){c3I.wxVkey=1
var o4I=_mz(z,'d',['bind:_init',34,'rmId',1,'sourceFrom',2],[],e,s,gg)
_(c3I,o4I)
}
c3I.wxXCkey=1
c3I.wxXCkey=3
}
var fYI=_v()
_(oVI,fYI)
if(_oz(z,37,e,s,gg)){fYI.wxVkey=1
var l5I=_mz(z,'a',['bind:_init',38,'haitaoDesc',1,'isHaitao',2,'rmId',3,'slot',4],[],e,s,gg)
_(fYI,l5I)
}
var cZI=_v()
_(oVI,cZI)
if(_oz(z,43,e,s,gg)){cZI.wxVkey=1
var a6I=_mz(z,'b',['bind:_init',44,'goodsPriceIntro',1,'rmId',2,'shopName',3,'slot',4],[],e,s,gg)
_(cZI,a6I)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
fYI.wxXCkey=3
cZI.wxXCkey=1
cZI.wxXCkey=3
_(cLI,oVI)
}
var hMI=_v()
_(oJI,hMI)
if(_oz(z,49,e,s,gg)){hMI.wxVkey=1
var t7I=_mz(z,'i',['bind:_init',50,'faq',1],[],e,s,gg)
_(hMI,t7I)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
cLI.wxXCkey=1
cLI.wxXCkey=3
hMI.wxXCkey=1
hMI.wxXCkey=3
_(xII,oJI)
}
else{xII.wxVkey=2
var e8I=_mz(z,'e',['bind:_init',52,'border',1],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
var o0I=function(oBJ,xAJ,fCJ,gg){
var hEJ=_mz(z,'f',['bind:_init',57,'bind:tap',1,'data-t',2,'isLink',3,'title',4],[],oBJ,xAJ,gg)
_(fCJ,hEJ)
return fCJ
}
b9I.wxXCkey=4
_2z(z,55,o0I,e,s,gg,b9I,'item','index','desc')
_(xII,e8I)
}
xII.wxXCkey=1
xII.wxXCkey=3
xII.wxXCkey=3
_(bGI,oHI)
}
bGI.wxXCkey=1
bGI.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx68_41()
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx68_42()
var oHJ=_v()
_(r,oHJ)
if(_oz(z,0,e,s,gg)){oHJ.wxVkey=1
var lIJ=_mz(z,'a',['bind:_init',1,'haitaoDesc',1],[],e,s,gg)
_(oHJ,lIJ)
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx68_43()
var tKJ=_mz(z,'a',['bind:_init',0,'goodsPriceIntro',1,'shopName',1],[],e,s,gg)
_(r,tKJ)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx68_44()
var bMJ=_mz(z,'movable-area',['bind:_init',0,'class',1],[],e,s,gg)
var oNJ=_mz(z,'movable-view',['bind:_init',2,'bind:change',1,'bind:touchend',2,'class',3,'damping',4,'data-t',5,'direction',6,'disabled',7,'x',8,'y',9],[],e,s,gg)
var xOJ=_n('slot')
_(oNJ,xOJ)
_(bMJ,oNJ)
_(r,bMJ)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx68_45()
var fQJ=_v()
_(r,fQJ)
if(_oz(z,0,e,s,gg)){fQJ.wxVkey=1
var cRJ=_mz(z,'c',['bind:_init',1,'danmakuSource',1,'isFullScreen',2],[],e,s,gg)
var hSJ=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oTJ=_mz(z,'view',['bind:tap',6,'class',1,'data-t',2],[],e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,9,e,s,gg)){cUJ.wxVkey=1
var oVJ=_mz(z,'a',['bind:_init',10,'bind:video-ready',1,'controlsClass',2,'controlsStyle',3,'cover',4,'data-ref',5,'data-t',6,'enableProgressGesture',7,'height',8,'isFullScreen',9,'isShowControl',10,'isShowFullToggle',11,'isShowPlayIcon',12,'isShowPlayToggle',13,'isSupportBgToggle',14,'loop',15,'playIconClass',16,'playIconUrl',17,'src',18,'width',19],[],e,s,gg)
_(cUJ,oVJ)
}
cUJ.wxXCkey=1
cUJ.wxXCkey=3
_(hSJ,oTJ)
var lWJ=_mz(z,'view',['bind:tap',30,'class',1,'data-t',2],[],e,s,gg)
var aXJ=_mz(z,'b',['bind:_init',33,'color',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(lWJ,aXJ)
_(hSJ,lWJ)
_(cRJ,hSJ)
_(fQJ,cRJ)
}
fQJ.wxXCkey=1
fQJ.wxXCkey=3
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx68_46()
var eZJ=_v()
_(r,eZJ)
if(_oz(z,0,e,s,gg)){eZJ.wxVkey=1
var b1J=_mz(z,'a',['active',1,'bind:_init',1,'bind:tap',2,'border',3,'color',4,'data-t',5,'lineClass',6,'lineWidth',7,'navClass',8,'pid',9,'tabActiveClass',10,'tabClass',11],[],e,s,gg)
var o2J=_v()
_(b1J,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_mz(z,'b',['bind:_init',16,'pid',1,'title',2],[],f5J,o4J,gg)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=4
_2z(z,14,x3J,e,s,gg,o2J,'item','index','name')
_(eZJ,b1J)
}
eZJ.wxXCkey=1
eZJ.wxXCkey=3
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx68_47()
var o0J=_mz(z,'a',['bind:_init',0,'bind:dmc-jump',1,'data-t',1,'goodsBaseInfo',2,'route',3,'shopBaseInfo',4,'shopMpInfo',5,'themeVars',6],[],e,s,gg)
_(r,o0J)
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx68_48()
var aBK=_mz(z,'a',['bind:_init',0,'customClass',1,'overlayStyle',1,'show',2],[],e,s,gg)
_(r,aBK)
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx68_49()
var eDK=_mz(z,'b',['bind:_init',0,'bind:after-leave',1,'bind:close',1,'class',2,'closeable',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var bEK=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oFK=_mz(z,'c',['bind:_init',12,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(bEK,oFK)
var xGK=_v()
_(bEK,xGK)
var oHK=function(cJK,fIK,hKK,gg){
var cMK=_mz(z,'a',['bind:_init',21,'bind:go-to-cart',1,'bind:popup-close',2,'combo',3,'ctx',4,'data-t',5,'index',6,'kdtId',7,'offlineId',8],[],cJK,fIK,gg)
_(hKK,cMK)
return hKK
}
xGK.wxXCkey=4
_2z(z,19,oHK,e,s,gg,xGK,'item','index','recommendType')
_(eDK,bEK)
_(r,eDK)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx68_50()
var lOK=_mz(z,'view',['class',0,'data-viewlog',1],[],e,s,gg)
var aPK=_mz(z,'a',['bind:_init',2,'class',1,'name',2],[],e,s,gg)
_(lOK,aPK)
var tQK=_n('view')
_rz(z,tQK,'class',5,e,s,gg)
var eRK=_n('view')
_rz(z,eRK,'class',6,e,s,gg)
var bSK=_mz(z,'b',['bind:_init',7,'bind:popup-close',1,'class',2,'ctx',3,'data-t',4,'data-viewlog',5,'goods',6],[],e,s,gg)
_(eRK,bSK)
var oTK=_mz(z,'a',['bind:_init',15,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(eRK,oTK)
_(tQK,eRK)
var xUK=_v()
_(tQK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_mz(z,'b',['bind:_init',23,'bind:change-checked',1,'bind:popup-close',2,'class',3,'ctx',4,'data-t',5,'data-viewlog',6,'goods',7],[],cXK,fWK,gg)
_(hYK,c1K)
return hYK
}
xUK.wxXCkey=4
_2z(z,21,oVK,e,s,gg,xUK,'item','index','id')
_(lOK,tQK)
var o2K=_n('view')
_rz(z,o2K,'class',31,e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,32,e,s,gg)){l3K.wxVkey=1
}
var a4K=_v()
_(o2K,a4K)
if(_oz(z,33,e,s,gg)){a4K.wxVkey=1
}
l3K.wxXCkey=1
a4K.wxXCkey=1
_(lOK,o2K)
_(r,lOK)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx68_51()
var e6K=_mz(z,'view',['catch:tap',0,'class',1,'data-t',1],[],e,s,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,3,e,s,gg)){b7K.wxVkey=1
}
else{b7K.wxVkey=2
var o8K=_mz(z,'view',['catch:tap',4,'class',1,'data-t',2],[],e,s,gg)
var x9K=_mz(z,'a',['bind:_init',7,'class',1,'name',2,'size',3],[],e,s,gg)
_(o8K,x9K)
_(b7K,o8K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
_(r,e6K)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx68_52()
var fAL=_n('view')
var cBL=_v()
_(fAL,cBL)
if(_oz(z,0,e,s,gg)){cBL.wxVkey=1
var oDL=_mz(z,'a',['bind:_init',1,'bind:closePopup',1,'bind:countDownChange',2,'bind:showSku',3,'data-t',4,'detail',5,'formattedTime',6,'show',7,'time',8],[],e,s,gg)
_(cBL,oDL)
}
var hCL=_v()
_(fAL,hCL)
if(_oz(z,10,e,s,gg)){hCL.wxVkey=1
var cEL=_mz(z,'b',['bind:_init',11,'bind:showPopup',1,'data-t',2,'detail',3,'formattedTime',4,'liveIconData',5,'show',6],[],e,s,gg)
_(hCL,cEL)
}
cBL.wxXCkey=1
cBL.wxXCkey=3
hCL.wxXCkey=1
hCL.wxXCkey=3
_(r,fAL)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx68_53()
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx68_54()
var aHL=_mz(z,'a',['bind:_init',0,'closeOnClickOverlay',1,'customStyle',1,'round',2,'show',3],[],e,s,gg)
var tIL=_mz(z,'b',['bind:_init',5,'bind:change',1,'data-t',2,'time',3,'useSlot',4],[],e,s,gg)
_(aHL,tIL)
_(r,aHL)
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx68_55()
var bKL=_n('view')
_rz(z,bKL,'style',0,e,s,gg)
var oLL=_mz(z,'a',['bind:_init',1,'bind:tap',1,'data-t',2,'show',3,'zIndex',4],[],e,s,gg)
_(bKL,oLL)
var xML=_mz(z,'b',['bind:_init',6,'bind:sale-reminder-success',1,'data-ref',2,'data-t',3,'saleReminder',4],[],e,s,gg)
_(bKL,xML)
var oNL=_mz(z,'c',['bind:_init',11,'bind:hide-sku',1,'bind:stock-reminder-success',2,'data-ref',3,'data-t',4,'stockReminder',5],[],e,s,gg)
_(bKL,oNL)
_(r,bKL)
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx68_56()
var cPL=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var hQL=_v()
_(cPL,hQL)
if(_oz(z,9,e,s,gg)){hQL.wxVkey=1
var oRL=_mz(z,'view',['catch:tap',10,'class',1,'data-t',2],[],e,s,gg)
var cSL=_mz(z,'a',['bind:_init',13,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(oRL,cSL)
_(hQL,oRL)
}
hQL.wxXCkey=1
hQL.wxXCkey=3
_(r,cPL)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx68_57()
var lUL=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var aVL=_mz(z,'view',['catch:tap',9,'class',1,'data-t',2],[],e,s,gg)
var tWL=_mz(z,'a',['bind:_init',12,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(aVL,tWL)
_(lUL,aVL)
_(r,lUL)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx68_58()
var bYL=_n('view')
_rz(z,bYL,'class',0,e,s,gg)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,2,e,s,gg)){oZL.wxVkey=1
var c4L=_v()
_(oZL,c4L)
if(_oz(z,5,e,s,gg)){c4L.wxVkey=1
var o6L=_mz(z,'c',['bind:_init',6,'rmId',1],[],e,s,gg)
_(c4L,o6L)
var c7L=_mz(z,'d',['bind:_init',8,'rmId',1],[],e,s,gg)
_(c4L,c7L)
var o8L=_mz(z,'e',['bind:_init',10,'rmId',1],[],e,s,gg)
_(c4L,o8L)
var l9L=_mz(z,'f',['bind:_init',12,'rmId',1],[],e,s,gg)
_(c4L,l9L)
var a0L=_mz(z,'g',['bind:_init',14,'rmId',1],[],e,s,gg)
_(c4L,a0L)
var tAM=_mz(z,'h',['bind:_init',16,'rmId',1],[],e,s,gg)
_(c4L,tAM)
var eBM=_mz(z,'i',['bind:_init',18,'rmId',1],[],e,s,gg)
_(c4L,eBM)
}
var h5L=_v()
_(oZL,h5L)
if(_oz(z,20,e,s,gg)){h5L.wxVkey=1
var bCM=_mz(z,'e',['bind:_init',21,'rmId',1],[],e,s,gg)
_(h5L,bCM)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
h5L.wxXCkey=1
h5L.wxXCkey=3
var o2L=_v()
_(oZL,o2L)
if(_oz(z,23,e,s,gg)){o2L.wxVkey=1
var oDM=_mz(z,'j',['bind:_init',24,'bind:dmc-jump',1,'bind:log',2,'ctxObj',3,'data-t',4,'goodsBaseInfo',5,'kdtId',6,'marketing',7,'offlineId',8,'themeVars',9],[],e,s,gg)
_(o2L,oDM)
}
var xEM=_mz(z,'k',['bind:_init',34,'bind:dmc-jump',1,'data-t',2,'goodsBaseInfo',3,'routeData',4,'shopBaseInfo',5,'shopMpInfo',6,'themeVars',7],[],e,s,gg)
_(oZL,xEM)
var oFM=_mz(z,'l',['bind:_init',42,'bind:dmc-jump',1,'bind:stock-reminder-success',2,'data-t',3,'goodsActivity',4,'goodsBaseInfo',5,'goodsMetaInfo',6,'kdtId',7,'serverStatus',8,'staticConfig',9,'themeVars',10,'umpActivity',11],[],e,s,gg)
_(oZL,oFM)
var fGM=_mz(z,'m',['bind:_init',54,'bind:update-icon',1,'data-t',2,'goodsBaseInfo',3],[],e,s,gg)
_(oZL,fGM)
var cHM=_mz(z,'n',['bind:_init',58,'bind:dmc-jump',1,'data-t',2,'goodsBaseInfo',3],[],e,s,gg)
_(oZL,cHM)
var hIM=_mz(z,'o',['bind:_init',62,'shopBaseInfo',1,'shopMpInfo',2,'themeVars',3],[],e,s,gg)
_(oZL,hIM)
var oJM=_mz(z,'p',['alias',66,'bind:_init',1,'bind:dmc-jump',2,'currentActivity',3,'data-t',4,'kdtId',5],[],e,s,gg)
_(oZL,oJM)
var cKM=_n('q')
_rz(z,cKM,'bind:_init',72,e,s,gg)
_(oZL,cKM)
var f3L=_v()
_(oZL,f3L)
if(_oz(z,74,e,s,gg)){f3L.wxVkey=1
var oLM=_v()
_(f3L,oLM)
if(_oz(z,75,e,s,gg)){oLM.wxVkey=1
var aNM=_mz(z,'a',['bind:_init',76,'bind:wechat-subscribe-message-push',1,'data-t',2,'getUserInfo',3,'kdtId',4,'rmId',5],[],e,s,gg)
_(oLM,aNM)
}
var lMM=_v()
_(f3L,lMM)
if(_oz(z,82,e,s,gg)){lMM.wxVkey=1
var tOM=_mz(z,'a',['bind:_init',83,'bind:wechat-subscribe-message-push',1,'data-t',2,'getUserInfo',3,'kdtId',4,'rmId',5,'showGoodsShowcase',6,'showGoodsWish',7,'showMakeupOrder',8,'showVisitGift',9],[],e,s,gg)
_(lMM,tOM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
lMM.wxXCkey=1
lMM.wxXCkey=3
}
o2L.wxXCkey=1
o2L.wxXCkey=3
f3L.wxXCkey=1
f3L.wxXCkey=3
}
var x1L=_v()
_(bYL,x1L)
if(_oz(z,93,e,s,gg)){x1L.wxVkey=1
var ePM=_mz(z,'b',['bind:_init',94,'rmId',1],[],e,s,gg)
_(x1L,ePM)
}
var bQM=_n('r')
_rz(z,bQM,'bind:_init',96,e,s,gg)
_(bYL,bQM)
oZL.wxXCkey=1
oZL.wxXCkey=3
x1L.wxXCkey=1
x1L.wxXCkey=3
_(r,bYL)
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx68_59()
var xSM=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'round',3,'show',4],[],e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',6,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,7,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(oTM,cVM)
var hWM=function(cYM,oXM,oZM,gg){
var a2M=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],cYM,oXM,gg)
var t3M=_v()
_(a2M,t3M)
if(_oz(z,14,cYM,oXM,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
_(oZM,a2M)
return oZM
}
cVM.wxXCkey=2
_2z(z,9,hWM,e,s,gg,cVM,'item','index','alias')
fUM.wxXCkey=1
_(xSM,oTM)
_(r,xSM)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx68_60()
var b5M=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var o6M=_mz(z,'b',['bind:_init',9,'class',1,'color',2,'name',3],[],e,s,gg)
_(b5M,o6M)
_(r,b5M)
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx68_61()
var o8M=_mz(z,'a',['bind:_init',0,'bind:close',1,'customStyle',1,'data-t',2,'show',3],[],e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,5,e,s,gg)){f9M.wxVkey=1
var c0M=_v()
_(f9M,c0M)
var hAN=function(cCN,oBN,oDN,gg){
var aFN=_mz(z,'view',['bind:tap',10,'class',1,'data-t',2],[],cCN,oBN,gg)
var tGN=_mz(z,'b',['bind:_init',13,'checkedColor',1,'name',2,'value',3],[],cCN,oBN,gg)
_(aFN,tGN)
_(oDN,aFN)
return oDN
}
c0M.wxXCkey=4
_2z(z,8,hAN,e,s,gg,c0M,'item','index','index')
}
f9M.wxXCkey=1
f9M.wxXCkey=3
_(r,o8M)
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx68_62()
var bIN=_n('view')
_rz(z,bIN,'class',0,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,1,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,2,e,s,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
_(r,bIN)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx68_63()
var fMN=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'customClass',2,'data-t',3,'position',4,'round',5,'show',6,'title',7,'zIndex',8],[],e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,11,e,s,gg)){cNN.wxVkey=1
}
cNN.wxXCkey=1
_(r,fMN)
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx68_64()
var oPN=_mz(z,'a',['bind:_init',0,'bind:input',1,'class',1,'closeIcon',2,'closeIconPosition',3,'closeable',4,'data-model-id',5,'data-ref',6,'position',7,'round',8,'value',9],[],e,s,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,11,e,s,gg)){cQN.wxVkey=1
var oRN=_mz(z,'b',['bind:_init',12,'bind:tap',1,'block',2,'class',3,'data-t',4,'round',5,'type',6],[],e,s,gg)
_(cQN,oRN)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
_(r,oPN)
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx68_65()
var aTN=_v()
_(r,aTN)
if(_oz(z,0,e,s,gg)){aTN.wxVkey=1
var tUN=_mz(z,'a',['bind:_init',1,'bind:close',1,'data-t',2,'qrCodeUrl',3],[],e,s,gg)
_(aTN,tUN)
}
aTN.wxXCkey=1
aTN.wxXCkey=3
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m65=function(e,s,r,gg){
var z=gz$gwx68_66()
var bWN=_v()
_(r,bWN)
if(_oz(z,0,e,s,gg)){bWN.wxVkey=1
}
bWN.wxXCkey=1
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx68_67()
var xYN=_n('view')
_rz(z,xYN,'class',0,e,s,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,1,e,s,gg)){oZN.wxVkey=1
var h3N=_v()
_(oZN,h3N)
var o4N=function(o6N,c5N,l7N,gg){
var t9N=_v()
_(l7N,t9N)
if(_oz(z,6,o6N,c5N,gg)){t9N.wxVkey=1
var e0N=_mz(z,'a',['bind:_init',7,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'source',8],[],o6N,c5N,gg)
_(t9N,e0N)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
return l7N
}
h3N.wxXCkey=4
_2z(z,4,o4N,e,s,gg,h3N,'coupon','index','id')
var bAO=_v()
_(oZN,bAO)
var oBO=function(oDO,xCO,fEO,gg){
var hGO=_v()
_(fEO,hGO)
if(_oz(z,18,oDO,xCO,gg)){hGO.wxVkey=1
var oHO=_n('view')
var cIO=_mz(z,'b',['bind:_init',19,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'source',8],[],oDO,xCO,gg)
_(oHO,cIO)
var oJO=_mz(z,'a',['bind:_init',29,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'showGoodsShowcase',8,'showGoodsWish',9,'showMakeupOrder',10,'showVisitGift',11,'source',12],[],oDO,xCO,gg)
_(oHO,oJO)
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
return fEO
}
bAO.wxXCkey=4
_2z(z,17,oBO,e,s,gg,bAO,'coupon','index','')
}
var f1N=_v()
_(xYN,f1N)
if(_oz(z,43,e,s,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(xYN,c2N)
if(_oz(z,44,e,s,gg)){c2N.wxVkey=1
var lKO=_v()
_(c2N,lKO)
var aLO=function(eNO,tMO,bOO,gg){
var xQO=_v()
_(bOO,xQO)
if(_oz(z,49,eNO,tMO,gg)){xQO.wxVkey=1
var oRO=_mz(z,'a',['bind:_init',50,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'source',8],[],eNO,tMO,gg)
_(xQO,oRO)
}
xQO.wxXCkey=1
xQO.wxXCkey=3
return bOO
}
lKO.wxXCkey=4
_2z(z,47,aLO,e,s,gg,lKO,'coupon','index','id')
var fSO=_v()
_(c2N,fSO)
var cTO=function(oVO,hUO,cWO,gg){
var lYO=_v()
_(cWO,lYO)
if(_oz(z,61,oVO,hUO,gg)){lYO.wxVkey=1
var aZO=_n('view')
var t1O=_mz(z,'b',['bind:_init',62,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'source',8],[],oVO,hUO,gg)
_(aZO,t1O)
var e2O=_mz(z,'a',['bind:_init',72,'bind:close',1,'bind:subscribe-message',2,'coupon',3,'data-t',4,'disabled',5,'kdtId',6,'rmId',7,'showGoodsShowcase',8,'showGoodsWish',9,'showMakeupOrder',10,'showVisitGift',11,'source',12],[],oVO,hUO,gg)
_(aZO,e2O)
_(lYO,aZO)
}
lYO.wxXCkey=1
lYO.wxXCkey=3
return cWO
}
fSO.wxXCkey=4
_2z(z,60,cTO,e,s,gg,fSO,'coupon','index','')
}
oZN.wxXCkey=1
oZN.wxXCkey=3
f1N.wxXCkey=1
c2N.wxXCkey=1
c2N.wxXCkey=3
_(r,xYN)
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx68_68()
var o4O=_mz(z,'b',['bind:_init',0,'closeOnClickOverlay',1,'customStyle',1,'overlay',2,'show',3],[],e,s,gg)
var x5O=_n('view')
var o6O=_v()
_(x5O,o6O)
if(_oz(z,5,e,s,gg)){o6O.wxVkey=1
}
var f7O=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var c8O=_v()
_(f7O,c8O)
if(_oz(z,8,e,s,gg)){c8O.wxVkey=1
var h9O=_v()
_(c8O,h9O)
if(_oz(z,10,e,s,gg)){h9O.wxVkey=1
var cAP=_mz(z,'a',['bind:_init',11,'bind:close',1,'bind:subscribe-message',2,'data-t',3,'detail',4,'rmId',5,'source',6],[],e,s,gg)
_(h9O,cAP)
}
var o0O=_v()
_(c8O,o0O)
if(_oz(z,18,e,s,gg)){o0O.wxVkey=1
var oBP=_mz(z,'a',['bind:_init',19,'bind:close',1,'bind:subscribe-message',2,'data-t',3,'detail',4,'rmId',5,'showGoodsShowcase',6,'showGoodsWish',7,'showMakeupOrder',8,'showVisitGift',9,'source',10],[],e,s,gg)
_(o0O,oBP)
}
h9O.wxXCkey=1
h9O.wxXCkey=3
o0O.wxXCkey=1
o0O.wxXCkey=3
}
else{c8O.wxVkey=2
var lCP=_mz(z,'c',['bind:_init',30,'detail',1],[],e,s,gg)
_(c8O,lCP)
}
c8O.wxXCkey=1
c8O.wxXCkey=3
c8O.wxXCkey=3
_(x5O,f7O)
o6O.wxXCkey=1
_(o4O,x5O)
_(r,o4O)
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx68_69()
var tEP=_v()
_(r,tEP)
if(_oz(z,0,e,s,gg)){tEP.wxVkey=1
var eFP=_v()
_(tEP,eFP)
if(_oz(z,2,e,s,gg)){eFP.wxVkey=1
var oHP=_mz(z,'a',['bind:_init',3,'bind:close-pop',1,'bind:subscribe-message',2,'data-t',3,'getUserInfo',4,'kdtId',5,'rmId',6,'source',7],[],e,s,gg)
_(eFP,oHP)
}
var bGP=_v()
_(tEP,bGP)
if(_oz(z,11,e,s,gg)){bGP.wxVkey=1
var xIP=_mz(z,'a',['bind:_init',12,'bind:close-pop',1,'bind:subscribe-message',2,'data-t',3,'getUserInfo',4,'kdtId',5,'rmId',6,'showGoodsShowcase',7,'showGoodsWish',8,'showMakeupOrder',9,'showVisitGift',10,'source',11],[],e,s,gg)
_(bGP,xIP)
}
eFP.wxXCkey=1
eFP.wxXCkey=3
bGP.wxXCkey=1
bGP.wxXCkey=3
}
tEP.wxXCkey=1
tEP.wxXCkey=3
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx68_70()
var fKP=_n('view')
_rz(z,fKP,'class',0,e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,2,e,s,gg)){cLP.wxVkey=1
var hMP=_v()
_(cLP,hMP)
if(_oz(z,3,e,s,gg)){hMP.wxVkey=1
var oNP=_mz(z,'b',['authTypeList',4,'bind:_init',1,'bind:next',2,'class',3,'data-t',4,'kdtId',5,'rmId',6],[],e,s,gg)
_(hMP,oNP)
}
hMP.wxXCkey=1
hMP.wxXCkey=3
}
var cOP=_v()
_(fKP,cOP)
if(_oz(z,12,e,s,gg)){cOP.wxVkey=1
var lQP=_mz(z,'a',['bind:_init',13,'bind:close',1,'bind:show-rule',2,'bind:subscribe-message',3,'data-t',4,'detail',5,'rmId',6,'show',7,'source',8],[],e,s,gg)
_(cOP,lQP)
}
var oPP=_v()
_(fKP,oPP)
if(_oz(z,22,e,s,gg)){oPP.wxVkey=1
var aRP=_mz(z,'a',['bind:_init',23,'bind:close',1,'bind:show-rule',2,'bind:subscribe-message',3,'data-t',4,'detail',5,'rmId',6,'show',7,'showGoodsShowcase',8,'showGoodsWish',9,'showMakeupOrder',10,'showVisitGift',11,'source',12],[],e,s,gg)
_(oPP,aRP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
oPP.wxXCkey=1
oPP.wxXCkey=3
var tSP=_mz(z,'c',['bind:_init',36,'bind:hide-rule',1,'data-t',2,'kdtId',3,'shopMetaInfo',4,'shopName',5,'show',6,'typeRule',7],[],e,s,gg)
_(fKP,tSP)
cLP.wxXCkey=1
cLP.wxXCkey=3
_(r,fKP)
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx68_71()
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx68_72()
var oVP=_n('view')
_rz(z,oVP,'class',0,e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,1,e,s,gg)){xWP.wxVkey=1
var cZP=_mz(z,'b',['bind:_init',2,'imageList',1],[],e,s,gg)
_(xWP,cZP)
}
var h1P=_n('view')
_rz(z,h1P,'class',4,e,s,gg)
var o2P=_v()
_(h1P,o2P)
if(_oz(z,5,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(h1P,c3P)
if(_oz(z,6,e,s,gg)){c3P.wxVkey=1
}
var o4P=_v()
_(h1P,o4P)
if(_oz(z,7,e,s,gg)){o4P.wxVkey=1
}
o2P.wxXCkey=1
c3P.wxXCkey=1
o4P.wxXCkey=1
_(oVP,h1P)
var oXP=_v()
_(oVP,oXP)
if(_oz(z,8,e,s,gg)){oXP.wxVkey=1
var l5P=_n('view')
_rz(z,l5P,'class',9,e,s,gg)
var a6P=_v()
_(l5P,a6P)
if(_oz(z,10,e,s,gg)){a6P.wxVkey=1
}
var t7P=_v()
_(l5P,t7P)
if(_oz(z,11,e,s,gg)){t7P.wxVkey=1
}
a6P.wxXCkey=1
t7P.wxXCkey=1
_(oXP,l5P)
}
var fYP=_v()
_(oVP,fYP)
if(_oz(z,12,e,s,gg)){fYP.wxVkey=1
var e8P=_mz(z,'a',['bind:_init',13,'border',1],[],e,s,gg)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,15,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
_(fYP,e8P)
}
xWP.wxXCkey=1
xWP.wxXCkey=3
oXP.wxXCkey=1
fYP.wxXCkey=1
fYP.wxXCkey=3
_(r,oVP)
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx68_73()
var xAQ=_n('view')
_rz(z,xAQ,'style',0,e,s,gg)
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,1,e,s,gg)){oBQ.wxVkey=1
var cDQ=_mz(z,'b',['bind:_init',2,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'value',7,'valueClass',8],[],e,s,gg)
_(oBQ,cDQ)
}
var fCQ=_v()
_(xAQ,fCQ)
if(_oz(z,12,e,s,gg)){fCQ.wxVkey=1
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,13,e,s,gg)){hEQ.wxVkey=1
var oFQ=_mz(z,'a',['activities',14,'bind:_init',1,'bind:close',2,'customStyle',3,'data-t',4,'rmId',5,'show',6,'themeColors',7],[],e,s,gg)
_(hEQ,oFQ)
}
hEQ.wxXCkey=1
hEQ.wxXCkey=3
}
oBQ.wxXCkey=1
oBQ.wxXCkey=3
fCQ.wxXCkey=1
fCQ.wxXCkey=3
_(r,xAQ)
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx68_74()
var oHQ=_mz(z,'a',['bind:_init',0,'bind:close',1,'bind:confirm',1,'bodyBackgroundColor',2,'btnTextColor',3,'buttonText',4,'class',5,'color',6,'customStyle',7,'data-t',8,'overlayStyle',9,'show',10,'showClose',11,'themeColors',12,'title',13],[],e,s,gg)
var aJQ=_v()
_(oHQ,aJQ)
var tKQ=function(bMQ,eLQ,oNQ,gg){
var oPQ=_mz(z,'b',['bind:_init',18,'border',1,'class',2,'valueClass',3],[],bMQ,eLQ,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,22,bMQ,eLQ,gg)){fQQ.wxVkey=1
var hSQ=_mz(z,'c',['bind:_init',23,'color',1,'customClass',2,'round',3,'size',4,'slot',5,'textColor',6],[],bMQ,eLQ,gg)
_(fQQ,hSQ)
}
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,30,bMQ,eLQ,gg)){cRQ.wxVkey=1
}
fQQ.wxXCkey=1
fQQ.wxXCkey=3
cRQ.wxXCkey=1
_(oNQ,oPQ)
return oNQ
}
aJQ.wxXCkey=4
_2z(z,16,tKQ,e,s,gg,aJQ,'item','index','promotionTypeName')
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,31,e,s,gg)){lIQ.wxVkey=1
}
lIQ.wxXCkey=1
_(r,oHQ)
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m74=function(e,s,r,gg){
var z=gz$gwx68_75()
var cUQ=_v()
_(r,cUQ)
if(_oz(z,0,e,s,gg)){cUQ.wxVkey=1
var oVQ=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'center',3,'customClass',4,'data-t',5,'isLink',6,'title',7,'titleWidth',8],[],e,s,gg)
var lWQ=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,12,e,s,gg)){aXQ.wxVkey=1
var tYQ=_mz(z,'b',['bind:_init',13,'color',1,'size',2,'textColor',3],[],e,s,gg)
_(aXQ,tYQ)
}
aXQ.wxXCkey=1
aXQ.wxXCkey=3
_(oVQ,lWQ)
_(cUQ,oVQ)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
return r
}
e_[x[74]]={f:m74,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m75=function(e,s,r,gg){
var z=gz$gwx68_76()
var b1Q=_n('view')
_rz(z,b1Q,'class',0,e,s,gg)
var o2Q=_mz(z,'a',['bind:_init',1,'bind:tap',1,'class',2,'customClass',3,'customStyle',4,'data-t',5,'size',6,'type',7],[],e,s,gg)
_(b1Q,o2Q)
var x3Q=_mz(z,'a',['bind:_init',9,'bind:tap',1,'class',2,'customClass',3,'customStyle',4,'data-t',5,'size',6,'type',7],[],e,s,gg)
_(b1Q,x3Q)
_(r,b1Q)
return r
}
e_[x[75]]={f:m75,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m76=function(e,s,r,gg){
var z=gz$gwx68_77()
var f5Q=_v()
_(r,f5Q)
if(_oz(z,0,e,s,gg)){f5Q.wxVkey=1
var c6Q=_mz(z,'b',['bind:_init',1,'bind:close',1,'class',2,'customStyle',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var o8Q=_n('view')
_rz(z,o8Q,'class',11,e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,12,e,s,gg)){c9Q.wxVkey=1
}
else{c9Q.wxVkey=2
var lAR=_n('slot')
_rz(z,lAR,'name',13,e,s,gg)
_(c9Q,lAR)
}
var o0Q=_v()
_(o8Q,o0Q)
if(_oz(z,14,e,s,gg)){o0Q.wxVkey=1
var aBR=_mz(z,'c',['bind:_init',15,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(o0Q,aBR)
}
c9Q.wxXCkey=1
o0Q.wxXCkey=1
o0Q.wxXCkey=3
_(c6Q,o8Q)
var tCR=_n('slot')
_(c6Q,tCR)
var h7Q=_v()
_(c6Q,h7Q)
if(_oz(z,20,e,s,gg)){h7Q.wxVkey=1
var eDR=_n('view')
_rz(z,eDR,'class',21,e,s,gg)
var bER=_v()
_(eDR,bER)
if(_oz(z,22,e,s,gg)){bER.wxVkey=1
var oFR=_n('slot')
_rz(z,oFR,'name',23,e,s,gg)
_(bER,oFR)
}
else{bER.wxVkey=2
var xGR=_mz(z,'a',['bind:_init',24,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'round',5,'size',6,'type',7],[],e,s,gg)
_(bER,xGR)
}
bER.wxXCkey=1
bER.wxXCkey=3
_(h7Q,eDR)
}
h7Q.wxXCkey=1
h7Q.wxXCkey=3
_(f5Q,c6Q)
}
f5Q.wxXCkey=1
f5Q.wxXCkey=3
return r
}
e_[x[76]]={f:m76,j:[],i:[],ti:[],ic:[]}
d_[x[77]]={}
var m77=function(e,s,r,gg){
var z=gz$gwx68_78()
var fIR=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var cMR=_n('view')
_rz(z,cMR,'class',3,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,4,e,s,gg)){oNR.wxVkey=1
}
var lOR=_v()
_(cMR,lOR)
if(_oz(z,5,e,s,gg)){lOR.wxVkey=1
var tQR=_mz(z,'a',['bind:_init',6,'checkedColor',1,'class',2,'size',3,'value',4],[],e,s,gg)
_(lOR,tQR)
}
var aPR=_v()
_(cMR,aPR)
if(_oz(z,11,e,s,gg)){aPR.wxVkey=1
}
oNR.wxXCkey=1
lOR.wxXCkey=1
lOR.wxXCkey=3
aPR.wxXCkey=1
_(fIR,cMR)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,12,e,s,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,13,e,s,gg)){hKR.wxVkey=1
}
var oLR=_v()
_(fIR,oLR)
if(_oz(z,14,e,s,gg)){oLR.wxVkey=1
}
cJR.wxXCkey=1
hKR.wxXCkey=1
oLR.wxXCkey=1
_(r,fIR)
return r
}
e_[x[77]]={f:m77,j:[],i:[],ti:[],ic:[]}
d_[x[78]]={}
var m78=function(e,s,r,gg){
var z=gz$gwx68_79()
var bSR=_n('view')
_rz(z,bSR,'class',0,e,s,gg)
var xUR=_n('view')
_rz(z,xUR,'class',1,e,s,gg)
var oVR=_mz(z,'a',['bind:_init',2,'bind:change',1,'bind:clear',2,'border',3,'clearable',4,'customStyle',5,'data-t',6,'inputClass',7,'maxlength',8,'placeholder',9,'placeholderStyle',10,'value',11],[],e,s,gg)
_(xUR,oVR)
var fWR=_mz(z,'b',['bind:_init',14,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'disabled',5,'plain',6,'type',7],[],e,s,gg)
_(xUR,fWR)
_(bSR,xUR)
var cXR=_mz(z,'d',['bind:_init',22,'border',1,'color',2,'customClass',3,'data-ref',4,'lineWidth',5,'navClass',6,'pid',7],[],e,s,gg)
var hYR=_mz(z,'c',['bind:_init',30,'pid',1,'title',2],[],e,s,gg)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,33,e,s,gg)){oZR.wxVkey=1
var c1R=_v()
_(oZR,c1R)
if(_oz(z,34,e,s,gg)){c1R.wxVkey=1
var o2R=_mz(z,'b',['bind:_init',35,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4,'round',5,'size',6],[],e,s,gg)
_(c1R,o2R)
}
c1R.wxXCkey=1
c1R.wxXCkey=3
}
var l3R=_n('view')
_rz(z,l3R,'class',42,e,s,gg)
var t5R=_v()
_(l3R,t5R)
var e6R=function(o8R,b7R,x9R,gg){
var fAS=_mz(z,'e',['bind:_init',46,'bind:onChange',1,'chosenCoupons',2,'color',3,'coupon',4,'currency',5,'data-index',6,'data-t',7,'priceColor',8],[],o8R,b7R,gg)
_(x9R,fAS)
return x9R
}
t5R.wxXCkey=4
_2z(z,44,e6R,e,s,gg,t5R,'item','index','id')
var a4R=_v()
_(l3R,a4R)
if(_oz(z,55,e,s,gg)){a4R.wxVkey=1
}
a4R.wxXCkey=1
_(hYR,l3R)
oZR.wxXCkey=1
oZR.wxXCkey=3
_(cXR,hYR)
var cBS=_mz(z,'c',['bind:_init',56,'pid',1,'title',2],[],e,s,gg)
var hCS=_n('view')
_rz(z,hCS,'class',59,e,s,gg)
var cES=_v()
_(hCS,cES)
var oFS=function(aHS,lGS,tIS,gg){
var bKS=_mz(z,'e',['bind:_init',63,'coupon',1,'currency',2,'disabled',3],[],aHS,lGS,gg)
_(tIS,bKS)
return tIS
}
cES.wxXCkey=4
_2z(z,61,oFS,e,s,gg,cES,'item','index','id')
var oDS=_v()
_(hCS,oDS)
if(_oz(z,67,e,s,gg)){oDS.wxVkey=1
}
oDS.wxXCkey=1
_(cBS,hCS)
_(cXR,cBS)
_(bSR,cXR)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,68,e,s,gg)){oTR.wxVkey=1
var oLS=_mz(z,'b',['bind:_init',69,'bind:tap',1,'block',2,'class',3,'data-t',4,'round',5,'text',6,'type',7],[],e,s,gg)
_(oTR,oLS)
}
oTR.wxXCkey=1
oTR.wxXCkey=3
_(r,bSR)
return r
}
e_[x[78]]={f:m78,j:[],i:[],ti:[],ic:[]}
d_[x[79]]={}
var m79=function(e,s,r,gg){
var z=gz$gwx68_80()
var oNS=_mz(z,'b',['bind:_init',0,'bind:close',1,'customStyle',1,'data-t',2,'overlayStyle',3,'popupClass',4,'show',5,'showClose',6,'title',7],[],e,s,gg)
var fOS=_mz(z,'c',['bind:_init',9,'bind:change',1,'bind:exchange',2,'canCouponOverlying',3,'chosenCoupons',4,'coupons',5,'customClass',6,'data-ref',7,'data-t',8,'disabledCoupons',9,'exchangeButtonLoading',10,'exchangeButtonText',11,'id',12,'isInCouponOverWhitelist',13,'isRecommendedCoupons',14,'listClass',15,'showCloseButton',16,'showCount',17,'themeColor',18,'themeColors',19],[],e,s,gg)
_(oNS,fOS)
var cPS=_mz(z,'a',['bind:_init',29,'bind:clear',1,'bind:close',2,'data-t',3,'style',4,'themeColors',5],[],e,s,gg)
_(oNS,cPS)
_(r,oNS)
return r
}
e_[x[79]]={f:m79,j:[],i:[],ti:[],ic:[]}
d_[x[80]]={}
var m80=function(e,s,r,gg){
var z=gz$gwx68_81()
var oRS=_v()
_(r,oRS)
if(_oz(z,0,e,s,gg)){oRS.wxVkey=1
var cSS=_v()
_(oRS,cSS)
var oTS=function(aVS,lUS,tWS,gg){
var bYS=_mz(z,'a',['bind:_init',5,'bind:before-enter',1,'bind:leave',2,'customStyle',3,'data-t',4,'name',5,'show',6],[],aVS,lUS,gg)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,12,aVS,lUS,gg)){oZS.wxVkey=1
}
oZS.wxXCkey=1
_(tWS,bYS)
return tWS
}
cSS.wxXCkey=4
_2z(z,3,oTS,e,s,gg,cSS,'tradeRecord','index','index')
}
oRS.wxXCkey=1
oRS.wxXCkey=3
return r
}
e_[x[80]]={f:m80,j:[],i:[],ti:[],ic:[]}
d_[x[81]]={}
var m81=function(e,s,r,gg){
var z=gz$gwx68_82()
var o2S=_mz(z,'b',['bind:_init',0,'class',1,'customStyle',1,'overlay',2,'position',3,'show',4],[],e,s,gg)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,6,e,s,gg)){f3S.wxVkey=1
}
var c4S=_v()
_(o2S,c4S)
if(_oz(z,7,e,s,gg)){c4S.wxVkey=1
var h5S=_mz(z,'a',['bind:_init',8,'contactStyle',1,'opacityFull',2,'openType',3],[],e,s,gg)
_(c4S,h5S)
}
f3S.wxXCkey=1
c4S.wxXCkey=1
c4S.wxXCkey=3
_(r,o2S)
return r
}
e_[x[81]]={f:m81,j:[],i:[],ti:[],ic:[]}
d_[x[82]]={}
var m82=function(e,s,r,gg){
var z=gz$gwx68_83()
return r
}
e_[x[82]]={f:m82,j:[],i:[],ti:[],ic:[]}
d_[x[83]]={}
var m83=function(e,s,r,gg){
var z=gz$gwx68_84()
return r
}
e_[x[83]]={f:m83,j:[],i:[],ti:[],ic:[]}
d_[x[84]]={}
var m84=function(e,s,r,gg){
var z=gz$gwx68_85()
var l9S=_mz(z,'b',['bind:_init',0,'bind:tap',1,'border',1,'center',2,'data-t',3,'isLink',4],[],e,s,gg)
var a0S=_mz(z,'a',['bind:_init',6,'color',1,'customStyle',2,'name',3,'size',4,'slot',5],[],e,s,gg)
_(l9S,a0S)
_(r,l9S)
return r
}
e_[x[84]]={f:m84,j:[],i:[],ti:[],ic:[]}
d_[x[85]]={}
var m85=function(e,s,r,gg){
var z=gz$gwx68_86()
var eBT=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'customClass',2,'data-t',3,'isLink',4,'title',5,'titleClass',6],[],e,s,gg)
_(r,eBT)
return r
}
e_[x[85]]={f:m85,j:[],i:[],ti:[],ic:[]}
d_[x[86]]={}
var m86=function(e,s,r,gg){
var z=gz$gwx68_87()
var oDT=_mz(z,'a',['bind:_init',0,'catch:tap',1,'class',1,'data-t',2,'name',3,'size',4],[],e,s,gg)
_(r,oDT)
return r
}
e_[x[86]]={f:m86,j:[],i:[],ti:[],ic:[]}
d_[x[87]]={}
var m87=function(e,s,r,gg){
var z=gz$gwx68_88()
var oFT=_v()
_(r,oFT)
if(_oz(z,0,e,s,gg)){oFT.wxVkey=1
var fGT=_mz(z,'a',['alwaysEmbed',1,'autosize',1,'bind:_init',2,'bind:focus',3,'bind:input',4,'border',5,'data-t',6,'inputAlign',7,'label',8,'maxlength',9,'placeholder',10,'placeholderStyle',11,'titleWidth',12,'type',13,'value',14],[],e,s,gg)
_(oFT,fGT)
}
oFT.wxXCkey=1
oFT.wxXCkey=3
return r
}
e_[x[87]]={f:m87,j:[],i:[],ti:[],ic:[]}
d_[x[88]]={}
var m88=function(e,s,r,gg){
var z=gz$gwx68_89()
var hIT=_n('view')
_rz(z,hIT,'class',0,e,s,gg)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,1,e,s,gg)){oJT.wxVkey=1
var cKT=_n('view')
var oLT=_v()
_(cKT,oLT)
if(_oz(z,2,e,s,gg)){oLT.wxVkey=1
var lMT=_mz(z,'a',['arrowDirection',3,'bind:_init',1,'bind:tap',2,'border',3,'center',4,'class',5,'clickable',6,'customClass',7,'customStyle',8,'data-t',9,'icon',10,'isLink',11,'label',12,'required',13,'rightIconClass',14,'size',15,'title',16,'titleWidth',17],[],e,s,gg)
var aNT=_mz(z,'slot',['name',21,'slot',1],[],e,s,gg)
_(lMT,aNT)
var tOT=_mz(z,'slot',['name',23,'slot',1],[],e,s,gg)
_(lMT,tOT)
var ePT=_n('slot')
_rz(z,ePT,'name',25,e,s,gg)
_(lMT,ePT)
_(oLT,lMT)
}
else{oLT.wxVkey=2
var bQT=_mz(z,'view',['bind:tap',26,'class',1,'data-t',2],[],e,s,gg)
var oRT=_n('slot')
_rz(z,oRT,'name',29,e,s,gg)
_(bQT,oRT)
var xST=_mz(z,'b',['bind:_init',30,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(bQT,xST)
_(oLT,bQT)
}
oLT.wxXCkey=1
oLT.wxXCkey=3
oLT.wxXCkey=3
_(oJT,cKT)
}
var oTT=_n('slot')
_(hIT,oTT)
oJT.wxXCkey=1
oJT.wxXCkey=3
_(r,hIT)
return r
}
e_[x[88]]={f:m88,j:[],i:[],ti:[],ic:[]}
d_[x[89]]={}
var m89=function(e,s,r,gg){
var z=gz$gwx68_90()
var cVT=_n('view')
var hWT=_v()
_(cVT,hWT)
if(_oz(z,0,e,s,gg)){hWT.wxVkey=1
}
var oXT=_v()
_(cVT,oXT)
if(_oz(z,1,e,s,gg)){oXT.wxVkey=1
}
var cYT=_v()
_(cVT,cYT)
if(_oz(z,3,e,s,gg)){cYT.wxVkey=1
var oZT=_v()
_(cYT,oZT)
if(_oz(z,4,e,s,gg)){oZT.wxVkey=1
var a2T=_mz(z,'a',['amount',5,'bind:_init',1,'bind:change',2,'bind:error',3,'bind:navigate',4,'bind:pay-success',5,'biz',6,'data-t',7,'excludePayChannels',8,'height',9,'rmId',10,'style',11,'themeColor',12,'traceId',13],[],e,s,gg)
_(oZT,a2T)
}
var l1T=_v()
_(cYT,l1T)
if(_oz(z,19,e,s,gg)){l1T.wxVkey=1
var t3T=_mz(z,'b',['amount',20,'bind:_init',1,'bind:change',2,'bind:error',3,'bind:navigate',4,'bind:pay-success',5,'biz',6,'data-t',7,'excludePayChannels',8,'height',9,'rmId',10,'style',11,'themeColor',12,'traceId',13],[],e,s,gg)
_(l1T,t3T)
}
oZT.wxXCkey=1
oZT.wxXCkey=3
l1T.wxXCkey=1
l1T.wxXCkey=3
}
hWT.wxXCkey=1
oXT.wxXCkey=1
cYT.wxXCkey=1
cYT.wxXCkey=3
_(r,cVT)
return r
}
e_[x[89]]={f:m89,j:[],i:[],ti:[],ic:[]}
d_[x[90]]={}
var m90=function(e,s,r,gg){
var z=gz$gwx68_91()
var b5T=_n('view')
_rz(z,b5T,'class',0,e,s,gg)
var o6T=_n('view')
_rz(z,o6T,'hidden',1,e,s,gg)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,3,e,s,gg)){x7T.wxVkey=1
var f9T=_mz(z,'a',['bind:_init',4,'buttonStyle',1,'rmId',2],[],e,s,gg)
_(x7T,f9T)
}
var o8T=_v()
_(o6T,o8T)
if(_oz(z,7,e,s,gg)){o8T.wxVkey=1
var c0T=_mz(z,'b',['bind:_init',8,'buttonStyle',1,'rmId',2],[],e,s,gg)
_(o8T,c0T)
}
x7T.wxXCkey=1
x7T.wxXCkey=3
o8T.wxXCkey=1
o8T.wxXCkey=3
var hAU=_v()
_(o6T,hAU)
if(_oz(z,12,e,s,gg)){hAU.wxVkey=1
var cCU=_mz(z,'c',['activities',13,'bind:_init',1,'bind:close',2,'customStyle',3,'data-t',4,'rmId',5,'show',6,'themeColors',7],[],e,s,gg)
_(hAU,cCU)
}
var oBU=_v()
_(o6T,oBU)
if(_oz(z,21,e,s,gg)){oBU.wxVkey=1
var oDU=_mz(z,'d',['activities',22,'bind:_init',1,'bind:close',2,'customStyle',3,'data-t',4,'rmId',5,'show',6,'themeColors',7],[],e,s,gg)
_(oBU,oDU)
}
hAU.wxXCkey=1
hAU.wxXCkey=3
oBU.wxXCkey=1
oBU.wxXCkey=3
var lEU=_mz(z,'f',['bind:_init',30,'bind:close',1,'data-t',2,'show',3,'title',4,'whiteSpace',5],[],e,s,gg)
_(o6T,lEU)
_(b5T,o6T)
var aFU=_n('view')
_rz(z,aFU,'class',36,e,s,gg)
var tGU=_v()
_(aFU,tGU)
if(_oz(z,37,e,s,gg)){tGU.wxVkey=1
var bIU=_mz(z,'g',['bind:_init',38,'customStyle',1,'show',2,'zIndex',3],[],e,s,gg)
_(tGU,bIU)
}
var eHU=_v()
_(aFU,eHU)
if(_oz(z,42,e,s,gg)){eHU.wxVkey=1
var oJU=_mz(z,'h',['bind:_init',43,'color',1,'customStyle',2,'size',3,'type',4],[],e,s,gg)
_(eHU,oJU)
}
tGU.wxXCkey=1
tGU.wxXCkey=3
eHU.wxXCkey=1
eHU.wxXCkey=3
_(b5T,aFU)
var xKU=_mz(z,'e',['bind:_init',48,'bind:behaviorDidMount',1,'data-ref',2,'data-t',3],[],e,s,gg)
_(b5T,xKU)
_(r,b5T)
return r
}
e_[x[90]]={f:m90,j:[],i:[],ti:[],ic:[]}
d_[x[91]]={}
var m91=function(e,s,r,gg){
var z=gz$gwx68_92()
var fMU=_v()
_(r,fMU)
if(_oz(z,0,e,s,gg)){fMU.wxVkey=1
var cNU=_n('view')
_rz(z,cNU,'class',1,e,s,gg)
var hOU=_v()
_(cNU,hOU)
if(_oz(z,3,e,s,gg)){hOU.wxVkey=1
var cQU=_mz(z,'c',['bind:_init',4,'bind:cell-click',1,'data-t',2,'item',3],[],e,s,gg)
_(hOU,cQU)
var oPU=_v()
_(hOU,oPU)
if(_oz(z,8,e,s,gg)){oPU.wxVkey=1
var oRU=_mz(z,'a',['bind:_init',9,'bind:add',1,'bind:close',2,'bind:edit',3,'bind:select',4,'customEventHandler',5,'customStyle',6,'data-t',7,'rmId',8,'show',9],[],e,s,gg)
_(oPU,oRU)
}
oPU.wxXCkey=1
oPU.wxXCkey=3
}
else if(_oz(z,20,e,s,gg)){hOU.wxVkey=2
var aTU=_mz(z,'d',['bind:_init',21,'bind:cell-click',1,'data-t',2,'item',3],[],e,s,gg)
_(hOU,aTU)
var lSU=_v()
_(hOU,lSU)
if(_oz(z,25,e,s,gg)){lSU.wxVkey=1
var tUU=_mz(z,'b',['bind:_init',26,'bind:add',1,'bind:close',2,'bind:edit',3,'bind:select',4,'customStyle',5,'data-t',6,'rmId',7,'show',8,'title',9],[],e,s,gg)
_(lSU,tUU)
}
lSU.wxXCkey=1
lSU.wxXCkey=3
}
hOU.wxXCkey=1
hOU.wxXCkey=3
hOU.wxXCkey=3
_(fMU,cNU)
}
fMU.wxXCkey=1
fMU.wxXCkey=3
return r
}
e_[x[91]]={f:m91,j:[],i:[],ti:[],ic:[]}
d_[x[92]]={}
var m92=function(e,s,r,gg){
var z=gz$gwx68_93()
var bWU=_v()
_(r,bWU)
if(_oz(z,0,e,s,gg)){bWU.wxVkey=1
var oXU=_mz(z,'e',['bind:_init',1,'bind:expanded',1,'border',2,'data-t',3,'display',4,'goods',5,'orderPayment',6,'useDefaultHeader',7],[],e,s,gg)
var xYU=_v()
_(oXU,xYU)
if(_oz(z,9,e,s,gg)){xYU.wxVkey=1
}
var oZU=_v()
_(oXU,oZU)
if(_oz(z,11,e,s,gg)){oZU.wxVkey=1
var c2U=_mz(z,'a',['bind:_init',12,'customClass',1,'padding',2,'rmId',3,'useCustomTitleSlot',4],[],e,s,gg)
var h3U=_mz(z,'f',['bind:_init',17,'bind:tap',1,'data-t',2],[],e,s,gg)
_(c2U,h3U)
_(oZU,c2U)
}
var f1U=_v()
_(oXU,f1U)
if(_oz(z,20,e,s,gg)){f1U.wxVkey=1
var o4U=_mz(z,'b',['bind:_init',21,'customClass',1,'padding',2,'rmId',3,'useCustomTitleSlot',4],[],e,s,gg)
var c5U=_mz(z,'f',['bind:_init',26,'bind:tap',1,'data-t',2],[],e,s,gg)
_(o4U,c5U)
_(f1U,o4U)
}
oZU.wxXCkey=1
oZU.wxXCkey=3
f1U.wxXCkey=1
f1U.wxXCkey=3
var o6U=_v()
_(oXU,o6U)
if(_oz(z,30,e,s,gg)){o6U.wxVkey=1
var a8U=_mz(z,'c',['bind:_init',31,'bind:showActivityList',1,'customClass',2,'customStyle',3,'data-t',4,'notUseDialog',5,'rmId',6],[],e,s,gg)
_(o6U,a8U)
}
var l7U=_v()
_(oXU,l7U)
if(_oz(z,38,e,s,gg)){l7U.wxVkey=1
var t9U=_mz(z,'d',['bind:_init',39,'bind:showActivityList',1,'customClass',2,'customStyle',3,'data-t',4,'notUseDialog',5,'rmId',6],[],e,s,gg)
_(l7U,t9U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
l7U.wxXCkey=1
l7U.wxXCkey=3
var e0U=_mz(z,'g',['bind:_init',46,'bind:change',1,'bind:focus',2,'class',3,'data-t',4,'goods',5,'order',6],[],e,s,gg)
_(oXU,e0U)
xYU.wxXCkey=1
_(bWU,oXU)
}
bWU.wxXCkey=1
bWU.wxXCkey=3
return r
}
e_[x[92]]={f:m92,j:[],i:[],ti:[],ic:[]}
d_[x[93]]={}
var m93=function(e,s,r,gg){
var z=gz$gwx68_94()
var oBV=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var xCV=_v()
_(oBV,xCV)
if(_oz(z,4,e,s,gg)){xCV.wxVkey=1
var oDV=_v()
_(xCV,oDV)
if(_oz(z,5,e,s,gg)){oDV.wxVkey=1
}
oDV.wxXCkey=1
}
xCV.wxXCkey=1
_(r,oBV)
return r
}
e_[x[93]]={f:m93,j:[],i:[],ti:[],ic:[]}
d_[x[94]]={}
var m94=function(e,s,r,gg){
var z=gz$gwx68_95()
var cFV=_v()
_(r,cFV)
if(_oz(z,0,e,s,gg)){cFV.wxVkey=1
var hGV=_n('view')
_rz(z,hGV,'style',1,e,s,gg)
var oJV=_mz(z,'h',['bind:_init',2,'bind:close',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var lKV=_n('view')
_rz(z,lKV,'class',11,e,s,gg)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,12,e,s,gg)){aLV.wxVkey=1
var bOV=_mz(z,'d',['bind:_init',13,'bind:re-height',1,'data-t',2,'rmId',3,'skuHeight',4],[],e,s,gg)
_(aLV,bOV)
}
var oPV=_n('view')
_rz(z,oPV,'class',18,e,s,gg)
var xQV=_mz(z,'i',['bind:_init',19,'bind:preview',1,'data-t',2,'opt',3],[],e,s,gg)
_(oPV,xQV)
var oRV=_n('view')
_rz(z,oRV,'class',23,e,s,gg)
var cTV=_mz(z,'l',['bind:_init',24,'opt',1],[],e,s,gg)
_(oRV,cTV)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,26,e,s,gg)){fSV.wxVkey=1
var hUV=_mz(z,'n',['bind:_init',27,'opt',1],[],e,s,gg)
_(fSV,hUV)
}
var oVV=_mz(z,'k',['bind:_init',29,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(oRV,oVV)
fSV.wxXCkey=1
fSV.wxXCkey=3
_(oPV,oRV)
_(lKV,oPV)
var cWV=_n('view')
_rz(z,cWV,'class',33,e,s,gg)
var oXV=_v()
_(cWV,oXV)
if(_oz(z,34,e,s,gg)){oXV.wxVkey=1
var e2V=_mz(z,'m',['bind:_init',35,'opt',1],[],e,s,gg)
_(oXV,e2V)
}
var lYV=_v()
_(cWV,lYV)
if(_oz(z,37,e,s,gg)){lYV.wxVkey=1
var b3V=_mz(z,'j',['bind:_init',38,'bind:preview',1,'bind:select',2,'data-t',3,'opt',4,'selected',5],[],e,s,gg)
_(lYV,b3V)
}
var aZV=_v()
_(cWV,aZV)
if(_oz(z,44,e,s,gg)){aZV.wxVkey=1
var o4V=_mz(z,'f',['bind:_init',45,'bind:re-height',1,'data-t',2,'rmId',3,'skuHeight',4],[],e,s,gg)
_(aZV,o4V)
}
var t1V=_v()
_(cWV,t1V)
if(_oz(z,50,e,s,gg)){t1V.wxVkey=1
var x5V=_mz(z,'g',['bind:_init',51,'bind:change',1,'bind:openPopup',2,'data-t',3,'isGoodsDetailPage',4,'isOpenPrivacyWaybill',5,'isSkuOrder',6,'rmId',7],[],e,s,gg)
_(t1V,x5V)
}
oXV.wxXCkey=1
oXV.wxXCkey=3
lYV.wxXCkey=1
lYV.wxXCkey=3
aZV.wxXCkey=1
aZV.wxXCkey=3
t1V.wxXCkey=1
t1V.wxXCkey=3
_(lKV,cWV)
var tMV=_v()
_(lKV,tMV)
if(_oz(z,59,e,s,gg)){tMV.wxVkey=1
var o6V=_mz(z,'c',['bind:_init',60,'bind:re-height',1,'data-t',2,'rmId',3,'skuHeight',4],[],e,s,gg)
_(tMV,o6V)
}
var eNV=_v()
_(lKV,eNV)
if(_oz(z,65,e,s,gg)){eNV.wxVkey=1
var f7V=_mz(z,'e',['bind:_init',66,'bind:change',1,'bind:pay',2,'data-t',3,'opt',4,'rmId',5],[],e,s,gg)
_(eNV,f7V)
}
aLV.wxXCkey=1
aLV.wxXCkey=3
tMV.wxXCkey=1
tMV.wxXCkey=3
eNV.wxXCkey=1
eNV.wxXCkey=3
_(oJV,lKV)
_(hGV,oJV)
var oHV=_v()
_(hGV,oHV)
if(_oz(z,72,e,s,gg)){oHV.wxVkey=1
var c8V=_mz(z,'b',['bind:_init',73,'rmId',1,'skuHeight',2],[],e,s,gg)
_(oHV,c8V)
}
var cIV=_v()
_(hGV,cIV)
if(_oz(z,76,e,s,gg)){cIV.wxVkey=1
var h9V=_mz(z,'a',['bind:_init',77,'bind:close',1,'data-t',2,'themeColors',3,'value',4],[],e,s,gg)
_(cIV,h9V)
}
oHV.wxXCkey=1
oHV.wxXCkey=3
cIV.wxXCkey=1
cIV.wxXCkey=3
_(cFV,hGV)
}
cFV.wxXCkey=1
cFV.wxXCkey=3
return r
}
e_[x[94]]={f:m94,j:[],i:[],ti:[],ic:[]}
d_[x[95]]={}
var m95=function(e,s,r,gg){
var z=gz$gwx68_96()
var cAW=_mz(z,'c',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7,'zIndex',8],[],e,s,gg)
var oBW=_v()
_(cAW,oBW)
if(_oz(z,10,e,s,gg)){oBW.wxVkey=1
var aDW=_n('b')
_rz(z,aDW,'bind:_init',11,e,s,gg)
_(oBW,aDW)
}
var lCW=_v()
_(cAW,lCW)
if(_oz(z,12,e,s,gg)){lCW.wxVkey=1
var tEW=_n('view')
_rz(z,tEW,'class',13,e,s,gg)
var eFW=_v()
_(tEW,eFW)
var bGW=function(xIW,oHW,oJW,gg){
var cLW=_v()
_(oJW,cLW)
if(_oz(z,18,xIW,oHW,gg)){cLW.wxVkey=1
}
cLW.wxXCkey=1
return oJW
}
eFW.wxXCkey=2
_2z(z,16,bGW,e,s,gg,eFW,'c','index','index')
var hMW=_mz(z,'a',['bind:_init',19,'bind:tap',1,'block',2,'class',3,'color',4,'data-t',5,'round',6],[],e,s,gg)
_(tEW,hMW)
_(lCW,tEW)
}
oBW.wxXCkey=1
oBW.wxXCkey=3
lCW.wxXCkey=1
lCW.wxXCkey=3
_(r,cAW)
return r
}
e_[x[95]]={f:m95,j:[],i:[],ti:[],ic:[]}
d_[x[96]]={}
var m96=function(e,s,r,gg){
var z=gz$gwx68_97()
var cOW=_v()
_(r,cOW)
if(_oz(z,0,e,s,gg)){cOW.wxVkey=1
var oPW=_n('view')
_rz(z,oPW,'class',1,e,s,gg)
var aRW=_mz(z,'d',['bind:_init',2,'bind:tap',1,'class',2,'clickable',3,'data-t',4,'label',5],[],e,s,gg)
var eTW=_mz(z,'view',['class',8,'slot',1],[],e,s,gg)
var bUW=_mz(z,'b',['bind:_init',10,'catch:tap',1,'color',2,'data-t',3,'name',4],[],e,s,gg)
_(eTW,bUW)
_(aRW,eTW)
var tSW=_v()
_(aRW,tSW)
if(_oz(z,15,e,s,gg)){tSW.wxVkey=1
var oVW=_mz(z,'c',['bind:_init',16,'checkedColor',1,'data-ref',2,'slot',3,'value',4],[],e,s,gg)
_(tSW,oVW)
}
else{tSW.wxVkey=2
}
tSW.wxXCkey=1
tSW.wxXCkey=3
_(oPW,aRW)
var lQW=_v()
_(oPW,lQW)
if(_oz(z,22,e,s,gg)){lQW.wxVkey=1
var xWW=_v()
_(lQW,xWW)
if(_oz(z,23,e,s,gg)){xWW.wxVkey=1
var oXW=_mz(z,'a',['bind:_init',24,'bind:close',1,'data-t',2,'themeColors',3,'value',4],[],e,s,gg)
_(xWW,oXW)
}
xWW.wxXCkey=1
xWW.wxXCkey=3
}
lQW.wxXCkey=1
lQW.wxXCkey=3
_(cOW,oPW)
}
cOW.wxXCkey=1
cOW.wxXCkey=3
return r
}
e_[x[96]]={f:m96,j:[],i:[],ti:[],ic:[]}
d_[x[97]]={}
var m97=function(e,s,r,gg){
var z=gz$gwx68_98()
var cZW=_n('view')
_rz(z,cZW,'class',0,e,s,gg)
var o2W=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'valueClass',5],[],e,s,gg)
var c3W=_v()
_(o2W,c3W)
if(_oz(z,7,e,s,gg)){c3W.wxVkey=1
var o4W=_mz(z,'b',['bind:_init',8,'checkedColor',1,'disabled',2,'iconSize',3,'labelClass',4,'name',5,'value',6],[],e,s,gg)
var l5W=_n('view')
_rz(z,l5W,'class',15,e,s,gg)
var a6W=_v()
_(l5W,a6W)
if(_oz(z,16,e,s,gg)){a6W.wxVkey=1
var e8W=_mz(z,'c',['bind:_init',17,'color',1,'customClass',2,'hairline',3,'plain',4,'round',5,'textColor',6],[],e,s,gg)
_(a6W,e8W)
}
var t7W=_v()
_(l5W,t7W)
if(_oz(z,24,e,s,gg)){t7W.wxVkey=1
var b9W=_mz(z,'c',['bind:_init',25,'color',1,'customClass',2,'hairline',3,'plain',4,'round',5,'textColor',6],[],e,s,gg)
_(t7W,b9W)
}
a6W.wxXCkey=1
a6W.wxXCkey=3
t7W.wxXCkey=1
t7W.wxXCkey=3
_(o4W,l5W)
_(c3W,o4W)
}
else{c3W.wxVkey=2
var o0W=_n('view')
_rz(z,o0W,'class',32,e,s,gg)
var xAX=_v()
_(o0W,xAX)
if(_oz(z,33,e,s,gg)){xAX.wxVkey=1
var fCX=_mz(z,'c',['bind:_init',34,'color',1,'customClass',2,'round',3,'textColor',4,'type',5],[],e,s,gg)
_(xAX,fCX)
}
var oBX=_v()
_(o0W,oBX)
if(_oz(z,40,e,s,gg)){oBX.wxVkey=1
var cDX=_mz(z,'c',['bind:_init',41,'class',1,'color',2,'customClass',3,'round',4,'textColor',5],[],e,s,gg)
_(oBX,cDX)
}
xAX.wxXCkey=1
xAX.wxXCkey=3
oBX.wxXCkey=1
oBX.wxXCkey=3
_(c3W,o0W)
}
var hEX=_mz(z,'d',['bind:_init',47,'catch:tap',1,'customClass',2,'data-t',3,'name',4,'slot',5],[],e,s,gg)
_(o2W,hEX)
c3W.wxXCkey=1
c3W.wxXCkey=3
c3W.wxXCkey=3
_(cZW,o2W)
var h1W=_v()
_(cZW,h1W)
if(_oz(z,53,e,s,gg)){h1W.wxVkey=1
var oFX=_mz(z,'view',['catch:tap',54,'class',1,'data-t',2],[],e,s,gg)
var cGX=_mz(z,'d',['bind:_init',57,'class',1,'name',2],[],e,s,gg)
_(oFX,cGX)
_(h1W,oFX)
}
h1W.wxXCkey=1
h1W.wxXCkey=3
_(r,cZW)
return r
}
e_[x[97]]={f:m97,j:[],i:[],ti:[],ic:[]}
d_[x[98]]={}
var m98=function(e,s,r,gg){
var z=gz$gwx68_99()
var lIX=_mz(z,'c',['bind:_init',0,'bind:close',1,'bind:confirm',1,'btnTextColor',2,'buttonText',3,'closeOnConfirm',4,'color',5,'customStyle',6,'data-t',7,'disablePadding',8,'overlayStyle',9,'popupClass',10,'show',11,'showClose',12,'title',13],[],e,s,gg)
var aJX=_n('view')
_rz(z,aJX,'class',15,e,s,gg)
var tKX=_v()
_(aJX,tKX)
if(_oz(z,16,e,s,gg)){tKX.wxVkey=1
var bMX=_mz(z,'b',['bind:_init',17,'bind:save',1,'data-t',2,'rmId',3],[],e,s,gg)
_(tKX,bMX)
}
var oNX=_v()
_(aJX,oNX)
var xOX=function(fQX,oPX,cRX,gg){
var oTX=_v()
_(cRX,oTX)
if(_oz(z,25,fQX,oPX,gg)){oTX.wxVkey=1
var cUX=_mz(z,'a',['bind:_init',26,'bind:edit',1,'bind:select',2,'data-t',3,'forcePoiSelect',4,'item',5,'rmId',6,'switchable',7,'themeColors',8,'value',9],[],fQX,oPX,gg)
_(oTX,cUX)
}
oTX.wxXCkey=1
oTX.wxXCkey=3
return cRX
}
oNX.wxXCkey=4
_2z(z,23,xOX,e,s,gg,oNX,'item','index','index')
var eLX=_v()
_(aJX,eLX)
if(_oz(z,36,e,s,gg)){eLX.wxVkey=1
var oVX=_v()
_(eLX,oVX)
var lWX=function(tYX,aXX,eZX,gg){
var o2X=_v()
_(eZX,o2X)
if(_oz(z,40,tYX,aXX,gg)){o2X.wxVkey=1
var x3X=_mz(z,'a',['bind:_init',41,'bind:edit',1,'data-t',2,'inactive',3,'item',4,'rmId',5,'switchable',6,'themeColors',7,'value',8],[],tYX,aXX,gg)
_(o2X,x3X)
}
o2X.wxXCkey=1
o2X.wxXCkey=3
return eZX
}
oVX.wxXCkey=4
_2z(z,38,lWX,e,s,gg,oVX,'item','index','id')
}
tKX.wxXCkey=1
tKX.wxXCkey=3
eLX.wxXCkey=1
eLX.wxXCkey=3
_(lIX,aJX)
_(r,lIX)
return r
}
e_[x[98]]={f:m98,j:[],i:[],ti:[],ic:[]}
d_[x[99]]={}
var m99=function(e,s,r,gg){
var z=gz$gwx68_100()
var f5X=_mz(z,'a',['bind:_init',0,'bind:close',1,'bind:confirm',1,'btnTextColor',2,'buttonText',3,'closeOnConfirm',4,'color',5,'customStyle',6,'data-t',7,'disablePadding',8,'overlayStyle',9,'show',10,'title',11],[],e,s,gg)
var c6X=_v()
_(f5X,c6X)
var h7X=function(c9X,o8X,o0X,gg){
var aBY=_mz(z,'b',['bind:_init',16,'bind:tap',1,'border',2,'center',3,'customClass',4,'data-t',5,'valueClass',6],[],c9X,o8X,gg)
var eDY=_mz(z,'c',['bind:_init',23,'catch:tap',1,'customClass',2,'data-t',3,'name',4,'slot',5],[],c9X,o8X,gg)
_(aBY,eDY)
var tCY=_v()
_(aBY,tCY)
if(_oz(z,29,c9X,o8X,gg)){tCY.wxVkey=1
var bEY=_mz(z,'e',['bind:_init',30,'class',1,'color',2,'customClass',3,'hairline',4,'plain',5,'textColor',6],[],c9X,o8X,gg)
_(tCY,bEY)
}
var oFY=_mz(z,'d',['bind:_init',37,'checkedColor',1,'customClass',2,'iconSize',3,'name',4,'slot',5,'value',6],[],c9X,o8X,gg)
_(aBY,oFY)
tCY.wxXCkey=1
tCY.wxXCkey=3
_(o0X,aBY)
return o0X
}
c6X.wxXCkey=4
_2z(z,14,h7X,e,s,gg,c6X,'item','index','id')
_(r,f5X)
return r
}
e_[x[99]]={f:m99,j:[],i:[],ti:[],ic:[]}
d_[x[100]]={}
var m100=function(e,s,r,gg){
var z=gz$gwx68_101()
var oHY=_v()
_(r,oHY)
if(_oz(z,0,e,s,gg)){oHY.wxVkey=1
var fIY=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'center',3,'customClass',4,'data-t',5,'isLink',6,'title',7],[],e,s,gg)
_(oHY,fIY)
}
oHY.wxXCkey=1
oHY.wxXCkey=3
return r
}
e_[x[100]]={f:m100,j:[],i:[],ti:[],ic:[]}
d_[x[101]]={}
var m101=function(e,s,r,gg){
var z=gz$gwx68_102()
return r
}
e_[x[101]]={f:m101,j:[],i:[],ti:[],ic:[]}
d_[x[102]]={}
var m102=function(e,s,r,gg){
var z=gz$gwx68_103()
var oLY=_v()
_(r,oLY)
if(_oz(z,0,e,s,gg)){oLY.wxVkey=1
}
oLY.wxXCkey=1
return r
}
e_[x[102]]={f:m102,j:[],i:[],ti:[],ic:[]}
d_[x[103]]={}
var m103=function(e,s,r,gg){
var z=gz$gwx68_104()
var oNY=_v()
_(r,oNY)
var lOY=function(tQY,aPY,eRY,gg){
var oTY=_n('view')
_rz(z,oTY,'class',3,tQY,aPY,gg)
var xUY=_v()
_(oTY,xUY)
if(_oz(z,4,tQY,aPY,gg)){xUY.wxVkey=1
}
else if(_oz(z,5,tQY,aPY,gg)){xUY.wxVkey=2
}
else if(_oz(z,6,tQY,aPY,gg)){xUY.wxVkey=3
var oVY=_mz(z,'a',['bind:_init',7,'bind:change',1,'class',2,'data-t',3,'time',4,'useSlot',5],[],tQY,aPY,gg)
_(xUY,oVY)
}
else{xUY.wxVkey=4
}
xUY.wxXCkey=1
xUY.wxXCkey=3
_(eRY,oTY)
return eRY
}
oNY.wxXCkey=4
_2z(z,1,lOY,e,s,gg,oNY,'item','index','item')
return r
}
e_[x[103]]={f:m103,j:[],i:[],ti:[],ic:[]}
d_[x[104]]={}
var m104=function(e,s,r,gg){
var z=gz$gwx68_105()
var cXY=_n('view')
_rz(z,cXY,'class',0,e,s,gg)
var hYY=_v()
_(cXY,hYY)
if(_oz(z,1,e,s,gg)){hYY.wxVkey=1
var oZY=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var c1Y=_n('view')
_rz(z,c1Y,'class',5,e,s,gg)
var o2Y=_mz(z,'p',['bind:_init',6,'class',1],[],e,s,gg)
_(c1Y,o2Y)
var l3Y=_mz(z,'b',['bind:_init',8,'price',1],[],e,s,gg)
_(c1Y,l3Y)
_(oZY,c1Y)
_(hYY,oZY)
}
else{hYY.wxVkey=2
var a4Y=_n('view')
_rz(z,a4Y,'class',10,e,s,gg)
var t5Y=_mz(z,'a',['bind:_init',11,'color',1,'name',2],[],e,s,gg)
_(a4Y,t5Y)
var e6Y=_mz(z,'b',['bind:_init',14,'price',1],[],e,s,gg)
_(a4Y,e6Y)
_(hYY,a4Y)
}
hYY.wxXCkey=1
hYY.wxXCkey=3
hYY.wxXCkey=3
_(r,cXY)
return r
}
e_[x[104]]={f:m104,j:[],i:[],ti:[],ic:[]}
d_[x[105]]={}
var m105=function(e,s,r,gg){
var z=gz$gwx68_106()
var o8Y=_v()
_(r,o8Y)
if(_oz(z,0,e,s,gg)){o8Y.wxVkey=1
var x9Y=_mz(z,'b',['bind:_init',1,'closeOnClickOverlay',1,'customClass',2,'show',3],[],e,s,gg)
var o0Y=_mz(z,'c',['bind:_init',5,'bind:close',1,'data-t',2,'desc',3,'themeColors',4],[],e,s,gg)
_(x9Y,o0Y)
var fAZ=_mz(z,'d',['bind:_init',10,'evaluate',1,'themeColors',2],[],e,s,gg)
_(x9Y,fAZ)
var cBZ=_mz(z,'e',['bind:_init',13,'bind:tap',1,'class',2,'data-t',3,'goods',4,'prompt',5],[],e,s,gg)
_(x9Y,cBZ)
var hCZ=_mz(z,'a',['bind:_init',19,'bind:tap',1,'block',2,'color',3,'customClass',4,'customStyle',5,'data-t',6,'round',7,'style',8],[],e,s,gg)
_(x9Y,hCZ)
_(o8Y,x9Y)
}
o8Y.wxXCkey=1
o8Y.wxXCkey=3
return r
}
e_[x[105]]={f:m105,j:[],i:[],ti:[],ic:[]}
d_[x[106]]={}
var m106=function(e,s,r,gg){
var z=gz$gwx68_107()
var cEZ=_v()
_(r,cEZ)
if(_oz(z,0,e,s,gg)){cEZ.wxVkey=1
var oFZ=_mz(z,'a',['bind:_init',1,'bind:close',1,'bind:confirm',2,'closeOnClickOverlay',3,'data-t',4,'show',5,'showCancelButton',6,'showConfirmButton',7,'title',8,'useSlot',9],[],e,s,gg)
var lGZ=_n('view')
_rz(z,lGZ,'class',11,e,s,gg)
var eJZ=_n('view')
_rz(z,eJZ,'class',12,e,s,gg)
var bKZ=_v()
_(eJZ,bKZ)
if(_oz(z,13,e,s,gg)){bKZ.wxVkey=1
var xMZ=_v()
_(bKZ,xMZ)
if(_oz(z,14,e,s,gg)){xMZ.wxVkey=1
var oNZ=_n('view')
_rz(z,oNZ,'class',15,e,s,gg)
var fOZ=_v()
_(oNZ,fOZ)
if(_oz(z,16,e,s,gg)){fOZ.wxVkey=1
}
var cPZ=_v()
_(oNZ,cPZ)
if(_oz(z,17,e,s,gg)){cPZ.wxVkey=1
}
var hQZ=_v()
_(oNZ,hQZ)
if(_oz(z,18,e,s,gg)){hQZ.wxVkey=1
}
fOZ.wxXCkey=1
cPZ.wxXCkey=1
hQZ.wxXCkey=1
_(xMZ,oNZ)
}
xMZ.wxXCkey=1
}
var oLZ=_v()
_(eJZ,oLZ)
if(_oz(z,19,e,s,gg)){oLZ.wxVkey=1
var oRZ=_v()
_(oLZ,oRZ)
if(_oz(z,20,e,s,gg)){oRZ.wxVkey=1
}
oRZ.wxXCkey=1
}
bKZ.wxXCkey=1
oLZ.wxXCkey=1
_(lGZ,eJZ)
var aHZ=_v()
_(lGZ,aHZ)
if(_oz(z,21,e,s,gg)){aHZ.wxVkey=1
var cSZ=_n('view')
_rz(z,cSZ,'class',22,e,s,gg)
var oTZ=_v()
_(cSZ,oTZ)
if(_oz(z,23,e,s,gg)){oTZ.wxVkey=1
}
var lUZ=_v()
_(cSZ,lUZ)
if(_oz(z,24,e,s,gg)){lUZ.wxVkey=1
var tWZ=_n('van-loading')
_rz(z,tWZ,'bind:_init',25,e,s,gg)
_(lUZ,tWZ)
}
var aVZ=_v()
_(cSZ,aVZ)
if(_oz(z,26,e,s,gg)){aVZ.wxVkey=1
}
oTZ.wxXCkey=1
lUZ.wxXCkey=1
lUZ.wxXCkey=3
aVZ.wxXCkey=1
_(aHZ,cSZ)
}
var tIZ=_v()
_(lGZ,tIZ)
if(_oz(z,27,e,s,gg)){tIZ.wxVkey=1
var eXZ=_n('view')
var bYZ=_v()
_(eXZ,bYZ)
if(_oz(z,28,e,s,gg)){bYZ.wxVkey=1
}
var oZZ=_v()
_(eXZ,oZZ)
if(_oz(z,29,e,s,gg)){oZZ.wxVkey=1
var x1Z=_v()
_(oZZ,x1Z)
var o2Z=function(c4Z,f3Z,h5Z,gg){
var c7Z=_mz(z,'van-tag',['bind:_init',34,'color',1,'customClass',2,'round',3],[],c4Z,f3Z,gg)
_(h5Z,c7Z)
return h5Z
}
x1Z.wxXCkey=4
_2z(z,32,o2Z,e,s,gg,x1Z,'item','index','index')
}
bYZ.wxXCkey=1
oZZ.wxXCkey=1
oZZ.wxXCkey=3
_(tIZ,eXZ)
}
var o8Z=_mz(z,'b',['bind:_init',38,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'round',5,'textStyle',6],[],e,s,gg)
_(lGZ,o8Z)
aHZ.wxXCkey=1
aHZ.wxXCkey=3
tIZ.wxXCkey=1
tIZ.wxXCkey=3
_(oFZ,lGZ)
_(cEZ,oFZ)
}
cEZ.wxXCkey=1
cEZ.wxXCkey=3
return r
}
e_[x[106]]={f:m106,j:[],i:[],ti:[],ic:[]}
d_[x[107]]={}
var m107=function(e,s,r,gg){
var z=gz$gwx68_108()
var a0Z=_mz(z,'a',['bind:_init',0,'bind:close',1,'bind:confirm',1,'data-t',2,'displayData',3,'show',4,'themeColors',5],[],e,s,gg)
_(r,a0Z)
return r
}
e_[x[107]]={f:m107,j:[],i:[],ti:[],ic:[]}
d_[x[108]]={}
var m108=function(e,s,r,gg){
var z=gz$gwx68_109()
var eB1=_mz(z,'a',['bind:_init',0,'data-ref',1],[],e,s,gg)
_(r,eB1)
return r
}
e_[x[108]]={f:m108,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/goods-minor/@y-open/vt/dist/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/empty/index.wxml'] = [$gwx68, './packages/goods-minor/@y-open/vt/dist/empty/index.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/empty/index.wxml'] = $gwx68( './packages/goods-minor/@y-open/vt/dist/empty/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./key","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/index.wxml'] = [$gwx68, './packages/goods-minor/@y-open/vt/dist/number-keyboard/index.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/index.wxml'] = $gwx68( './packages/goods-minor/@y-open/vt/dist/number-keyboard/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/key.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/key.wxml'] = [$gwx68, './packages/goods-minor/@y-open/vt/dist/number-keyboard/key.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/number-keyboard/key.wxml'] = $gwx68( './packages/goods-minor/@y-open/vt/dist/number-keyboard/key.wxml' );
		__wxAppCode__['packages/goods-minor/@y-open/vt/dist/tree-select/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/tree-select/index.wxml'] = [$gwx68, './packages/goods-minor/@y-open/vt/dist/tree-select/index.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/tree-select/index.wxml'] = $gwx68( './packages/goods-minor/@y-open/vt/dist/tree-select/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y-open/vt/dist/uploader/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/uploader/index.wxml'] = [$gwx68, './packages/goods-minor/@y-open/vt/dist/uploader/index.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/uploader/index.wxml'] = $gwx68( './packages/goods-minor/@y-open/vt/dist/uploader/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"../../../@y-open/vt/dist/number-keyboard/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.wxml'] = [$gwx68, './packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.wxml'];else __wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.wxml'] = $gwx68( './packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.wxml' );
		__wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"../../../@y-open/vt/dist/uploader/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.wxml'] = [$gwx68, './packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.wxml'];else __wxAppCode__['packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.wxml'] = $gwx68( './packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/checkbox/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/header/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/header/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/components/header/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/header/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/components/header/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/info/index.json'] = {"component":true,"usingComponents":{"a":"./../../de-cpn/avatar/index","b":"./../../de-cpn/mobile/index","c":"./../../de-cpn/input/index","d":"./../../de-cpn/date/index","e":"./../../de-cpn/region/index","f":"./../../de-cpn/gender/index","g":"./../../de-cpn/single-select/index","h":"./../../de-cpn/multiple-select/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/info/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/components/info/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/info/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/components/info/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@y-open/vt/dist/uploader/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/datetime-picker/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","b":"/@y-open/vt/dist/cell-group/index","c":"/@y-open/vt/dist/cell/index","d":"/packages/async-tee/@y-open/vt/dist/checkbox/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/area/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","b":"/@y-open/vt/dist/cell-group/index","c":"/@y-open/vt/dist/cell/index","d":"/@y-open/vt/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"./../join-notice/index","d":"./components/header/index","e":"./components/info/index","f":"./components/agreement/index","g":"./components/submit/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/fast-join/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/fast-join/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/success/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/icon/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/success/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/join-notice/components/success/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/components/success/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/join-notice/components/success/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"./components/success/index","d":"./components/fail/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/index.wxml'] = [$gwx68, './packages/goods-minor/@y/tuc/src/join-notice/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/join-notice/index.wxml'] = $gwx68( './packages/goods-minor/@y/tuc/src/join-notice/index.wxml' );
		__wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.wxml'] = [$gwx68, './packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.wxml'];else __wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.wxml'] = $gwx68( './packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.wxml' );
		__wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'] = [$gwx68, './packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'];else __wxAppCode__['packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'] = $gwx68( './packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml' );
		__wxAppCode__['packages/goods-minor/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/index.wxml'] = [$gwx68, './packages/goods-minor/index.wxml'];else __wxAppCode__['packages/goods-minor/index.wxml'] = $gwx68( './packages/goods-minor/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.json'] = {"component":true,"usingComponents":{"a":"./cashier-icon","b":"/@y-open/vt/dist/icon/index","c":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./channel","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"../../../@y-open/vt/dist/number-keyboard/index","c":"./numpad","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./cashier-icon","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml' );
		__wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/dialog/index","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"./../components/selected","d":"./../components/list","e":"./../components/pay-login","f":"./../components/pay-passer","g":"/packages/async-tee/@y-open/vt/dist/skeleton/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'] = [$gwx68, './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'];else __wxAppCode__['packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'] = $gwx68( './packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./../components/cert-info-com","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.json'] = {"component":true,"usingComponents":{"a":"./../../../@y/tuc/src/fast-join/components/header/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./FastJoinHeader","b":"./../../../@y/tuc/src/fast-join/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.json'] = {"component":true,"usingComponents":{"a":"./../widgets/haitao-notification/rt/index","b":"./../widgets/price-intro/rt/index","c":"./../widgets/detail-title/rt/index","d":"/ext-tee-wsc-dc/extensions/showcase-container/rt/ShowcaseContainer","e":"/@y-open/vt/dist/cell-group/index","f":"/@y-open/vt/dist/cell/index","g":"/@y-open/vt/dist/tabs/index","h":"/@y-open/vt/dist/tab/index","i":"/packages/goods-core/@y/gc/components/goods-detail/faq/index","j":"./../components/detail/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"i":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-core/@y/gc/components/goods-detail/price-intro/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-wsc-goods/extensions/image-block/components/goods-video/index","b":"/@y-open/vt/dist/icon/index","c":"./../components/movable/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/tabs/index","b":"/@y-open/vt/dist/tab/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.json'] = {"component":true,"usingComponents":{"a":"./weapp/WeappFollow","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.json'] = {"component":true,"usingComponents":{"a":"./components/ComboItem","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./GoodsItem","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.json'] = {"component":true,"usingComponents":{"a":"./components/live-coupon-popup/index","b":"./components/live-coupon-icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/count-down/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/overlay/index","b":"./components/sale-reminder-popup","c":"./components/stock-reminder-popup","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/UmpVisitGift","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Popup","c":"/packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main","d":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","e":"/packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main","f":"./../../wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index","g":"./../../ext-tee-wsc-im-im-layer-local/rt/Main","h":"./../../wsc-tee-trade-order-pay-prompt-popup-local/rt/Main","i":"./../../sku-order-block-local/rt/SkuOrderPopup","j":"./../components/goods-makeup-order/Main","k":"./../components/follow-popup/Widget","l":"./../components/wx-subscription/Widget","m":"./../components/live-coupon/Widget","n":"./../ump/helpcut/Widget","o":"./../ump/launch-reservation-qrcode/Widget","p":"./../ump/question/Widget","q":"./../ump/wecom-benefit/Widget","r":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","e":"_","r":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/radio/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.json'] = {"component":true,"usingComponents":{"a":"./WecomStaffPopup","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.json'] = {"component":true,"usingComponents":{"a":"./CouponItem","b":"/packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.json'] = {"component":true,"usingComponents":{"a":"./CouponList","b":"/@y-open/vt/dist/popup/index","c":"./../../ump/visit-gift/visit-gift/components/error-info/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.json'] = {"component":true,"usingComponents":{"a":"./VisitGift","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.json'] = {"component":true,"usingComponents":{"a":"./GiftPop","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Popup","c":"./../../ump/visit-gift/visit-gift/components/rule-pop/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../components/image-block/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../activity-dialog/rt/index","b":"/@y-open/vt/dist/cell/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@y/wsc-tee-trade-common/components/OrderActionSheet","b":"/@y-open/vt/dist/cell/index","c":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/checkbox/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/tab/index","d":"/@y-open/vt/dist/tabs/index","e":"./../coupon-item/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../ActionButton","b":"./../ActionSheet","c":"./../list-container/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/transition/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton","b":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'] = [$gwx68, './packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'] = $gwx68( './packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/AddressCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/AddressCell.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/components/AddressCell.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/AddressCell.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/components/AddressCell.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/ContactCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/ContactCell.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/components/ContactCell.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/ContactCell.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/components/ContactCell.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/MessageCell.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/MessageCell.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/components/MessageCell.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/MessageCell.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/components/MessageCell.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.json'] = {"component":true,"usingComponents":{"a":"./../../assets-tee-extensions-cashier-pre-local/rt/SingleRow","b":"/packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index","b":"/packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index","c":"./../../ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index","d":"/packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index","e":"/packages/async-main/@y/pptb/lib/behavior/index","f":"../../../@y/wsc-tee-trade-common/components/InfoDialog","g":"/@y-open/vt/dist/overlay/index","h":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","e":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index","b":"./../../wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index","c":"./../components/AddressCell","d":"./../components/ContactCell","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index","b":"/packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index","c":"./../../ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index","d":"/packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index","e":"./../components/SkuOrderCollpaseItem","f":"./../components/CouponCellTitle","g":"./../components/MessageCell","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.wxml' );
		__wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.json'] = {"component":true,"usingComponents":{"a":"./../../trade-buy-privacy-bill-local/components/PrivacyBillRulePopup","b":"./OrderPopExtra","c":"./OrderBlock","d":"./SkuOrderContactInfo","e":"./SkuOrderPayBtn","f":"./SkuOrderInfo","g":"./../../trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill","h":"/@y-open/vt/dist/popup/index","i":"/packages/goods-core/@y/gc/components/sku/components/SkuImage","j":"/packages/goods-core/@y/gc/components/sku/components/SkuRowWrap","k":"/packages/goods-core/@y/gc/components/sku/components/SkuStepper","l":"/packages/goods-core/@y/gc/components/sku/components/SkuPrice","m":"/packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index","n":"/packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"i":"_","j":"_","k":"_","l":"_","m":"_","n":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.wxml'] = [$gwx68, './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.wxml'];else __wxAppCode__['packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.wxml'] = $gwx68( './packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.wxml' );
		__wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.wxml'] = [$gwx68, './packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.wxml'];else __wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.wxml'] = $gwx68( './packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.wxml' );
		__wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.json'] = {"component":true,"usingComponents":{"a":"./../components/PrivacyBillRulePopup","b":"/@y-open/vt/dist/icon/index","c":"/packages/async-tee/@y-open/vt/dist/checkbox/index","d":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.wxml'] = [$gwx68, './packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.wxml'];else __wxAppCode__['packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.wxml'] = $gwx68( './packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/dist/radio/index","c":"/packages/async-tee/@y-open/vt/dist/tag/index","d":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../address-list-item/rt/index","b":"./../../wechat-address/rt/index","c":"../../../../../@y/wsc-tee-trade-common/components/OrderActionSheet","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@y/wsc-tee-trade-common/components/OrderActionSheet","b":"/@y-open/vt/dist/cell/index","c":"/@y-open/vt/dist/icon/index","d":"/packages/async-tee/@y-open/vt/dist/radio/index","e":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/count-down/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./CapPrice","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"./../components/OrderPayPromptExpireTip","d":"./../components/OrderPayPromptEvaluate","e":"./../components/OrderPayPromptGoods","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/dialog/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../order-keep-dialog/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.wxml' );
		__wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/toast/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.wxml'] = [$gwx68, './packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.wxml'] = $gwx68( './packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.wxml' );
	
	define("packages/goods-minor/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[7],exports.modules={"+UkH":function(e,t,n){n.d(t,"a",function(){return s});class r{constructor(e,t){this.queue=e,this.turnAction=t,this.index=0,this.skips=[]}addSkip(e){this.isSkip(e)||this.skips.push(e)}isSkip(e){return this.skips.includes(e)}start(){var e=this.queue[this.index];this.isSkip(e)?this.continue():this.turnAction({type:this.queue[this.index]})}continue(){if(this.index+=1,this.queue[this.index]){var e=this.queue[this.index];this.isSkip(e)?this.continue():this.turnAction({type:this.queue[this.index]})}}}var o={INIT:"INIT",READY:"READY",OPEN:"OPEN",CLOSE:"CLOSE"},i=["ORDER_PAY_PROMPT","VISIT_GIFT"];class a{constructor(e){this.options=e,this.init(),this.popState=i.reduce((e,t)=>(e[t]=o.INIT,e),{}),this.skips=[]}checkAllReady(){return Object.keys(this.popState).every(e=>this.popState[e]===o.READY)}handleReadyEvent(e,t){this.popExec.isSkip(e)||(("boolean"==typeof t&&t||null!=t&&t.data)&&this.popExec.addSkip(e),this.checkAllReady()||(this.popState[e],this.popState[e]=o.READY,this.checkAllReady()&&this.handleAllReady()))}handleAllReady(){this.popExec.start()}handleCloseEvent(e){this.popState[e]!==o.CLOSE&&this.popExec.continue()}handleOpenEvent(){}handleStateChange(e){var{name:t,state:n,skip:r}=e;if(!this.popState[t])throw new Error("未知的 pop `"+t+"`");if(!o[n])throw new Error("未知的 state `"+n+"`");switch(n){case o.READY:this.handleReadyEvent(t,r);break;case o.CLOSE:this.handleCloseEvent(t);break;case o.OPEN:this.handleOpenEvent(t);}}init(){this.popExec=new r(i,e=>{var{type:t}=e;this.options.openPop(t)})}}function s(e){return new a(e)}},"+c3U":function(e,t,n){n.d(t,"a",function(){return o});var r=n("US/N"),o=async()=>{var e=await Object(r.default)({path:"/wsctrade/order/static-config.json",method:"POST",data:{keys:["sku_order_config"]}}),t={};try{t=JSON.parse(null==e?void 0:e.sku_order_config)}catch(e){}return t}},"/rCb":function(e,t,n){n.d(t,"a",function(){return r});var r={INIT:0,FLAGSHIP:1,EXCLUSIVE:2,CHAIN:3,BOUTIQUE:4,SHOPPING:5,REJECT:99}},"/zym":function(e,t,n){function r(e,t,n){if(void 0===t&&(t=2),void 0===n&&(n=!1),"number"!=typeof e)return"";var r=(e/100).toFixed(t);return n?parseFloat(r):r}n.d(t,"a",function(){return r}),n.d(t,"c",function(){return o}),n.d(t,"b",function(){return a});var o=e=>{var t=function(e,t,n){if(void 0===t&&(t=2),void 0===n&&(n=!1),"number"!=typeof e)return"";var r=(e/100).toFixed(t);return n?parseFloat(r):r}(e,2,!0);return t>=1e4?parseFloat((t/1e4).toFixed(1))+"w":""+t};function i(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,n=e+"";n.length<t;)n="0"+n;return n}function a(e,t){var{days:n}=t,{hours:r,minutes:o,seconds:a,milliseconds:s}=t;return-1===e.indexOf("DD")?r+=24*n:e=e.replace("DD",i(n)),-1===e.indexOf("HH")?o+=60*r:e=e.replace("HH",i(r)),-1===e.indexOf("mm")?a+=60*o:e=e.replace("mm",i(o)),-1===e.indexOf("ss")?s+=1e3*a:e=e.replace("ss",i(a)),e.replace("SSS",i(s,3))}},"0HbT":function(e,t,n){},"1QBI":function(e,t,n){function r(e){return(e="00"+e).slice(-2)}function o(e){var t=new Date(1e3*e);return t.getFullYear()+"."+r(t.getMonth()+1)+"."+r(t.getDate())}n.d(t,"a",function(){return o})},"2dXw":function(e,t,n){n.d(t,"d",function(){return u}),n.d(t,"a",function(){return p}),n.d(t,"c",function(){return h}),n.d(t,"b",function(){return f});var r,o=n("Fcif"),i=n("AGZf");!function(e){e[e.ForbidReceive=0]="ForbidReceive",e[e.OptionalReceive=1]="OptionalReceive",e[e.ForceReceive=2]="ForceReceive"}(r||(r={}));var a;r.OptionalReceive,r.ForceReceive;!function(e){e.EXPRESS="express"}(a||(a={}));var s,c;r.ForbidReceive;!function(e){e[e.Store=2]="Store"}(s||(s={})),function(e){e[e.Tuan=2]="Tuan",e[e.CashBack=203]="CashBack"}(c||(c={}));var u=(e,t)=>{var n=e.data.grouponModel||{},{header:a,receiveState:s}=(null==n?void 0:n.originGrouponData)||{};e.data.grouponModel=Object(o.a)({},e.data.grouponModel,{isChecked:t,receiveByGroupHeader:!a&&(s===r.ForceReceive||t)});var[c]=e.process.invoke("fetchShow");c.then(()=>{t&&Object(i.a)("收件人已切换为团长")})},d=n("E2EE"),l=n("aBxN"),p=d.initGrouponModel,h=(e,t)=>{v(e,t)},f=(e,t)=>{var n=e.data.grouponModel.originGrouponData,r=t===d.ExpressType.EXPRESS&&n.displayAgencyReceive,i=r&&!n.header,a=r&&n.header;e.data.grouponModel=Object(o.a)({},e.data.grouponModel,{expressType:t,showGrouponMember:i,showGrouponHeader:a})},v=(e,t)=>{var n,r,i=null==t||null==(n=t.tradeConfirmation)?void 0:n.group,a=null==t||null==(r=t.tradeConfirmation)?void 0:r.activityType;if(i&&!Object(l.c)(i)){var s,c;null!=i&&i.headerUserName&&(c={userName:i.headerUserName,tel:i.headerTel,province:i.headerProvince,city:i.headerCity,county:i.headerCounty,areaCode:i.headerAreaCode,addressDetail:i.headerAddressDetail,community:i.headerCommunity,idCardNumber:i.idCardNumber}),e.data.grouponModel=Object(o.a)({},e.data.grouponModel,{isGroupon:!0,isChecked:i.receiveState===d.GrouponReceive.ForceReceive||(null==(s=e.data.grouponModel)?void 0:s.isChecked),originGrouponData:i,headerInfo:c,isHeader:i.header,receiveState:i.receiveState,activityType:a});var u=m(e.data.grouponModel),p=d.grouponOptionalReceiveConfig[i.receiveState],h=null==d.grouponMemberReceiveConfig?void 0:d.grouponMemberReceiveConfig[i.receiveState];e.data.grouponModel=Object(o.a)({},e.data.grouponModel,u,{textConfig:p,memberTextConfig:h})}},m=e=>{var t=null==e?void 0:e.originGrouponData,{header:n,receiveState:r,displayAgencyReceive:o}=t,{isChecked:i,expressType:a}=e,s=a===d.ExpressType.EXPRESS&&o,c=s&&!n,u=s&&n;return{receiveByGroupHeader:!n&&(r===d.GrouponReceive.ForceReceive||i),grouponOptionalReceive:r===d.GrouponReceive.OptionalReceive,showGrouponMember:c,showGrouponHeader:u}}},"46RF":function(e,t,n){n.d(t,"a",function(){return r});n("+66q").a.TIMELIMITED_DISCOUNT;var r=94},"4ofq":function(e,t,n){n.d(t,"b",function(){return i}),n.d(t,"e",function(){return a}),n.d(t,"d",function(){return r}),n.d(t,"c",function(){return s}),n.d(t,"a",function(){return c});var r,o=n("+66q"),i=2,a=[o.a.TIMELIMITED_DISCOUNT];!function(e){e[e.EXPLAIN_VIDEO=1]="EXPLAIN_VIDEO",e[e.SHARE=2]="SHARE",e[e.GOODS_GROUP=3]="GOODS_GROUP",e[e.ALL_GOODS=4]="ALL_GOODS",e[e.GOODS_SEARCH=5]="GOODS_SEARCH",e[e.FROM_OTHER=6]="FROM_OTHER"}(r||(r={}));var s,c;r.ALL_GOODS,r.GOODS_SEARCH,r.GOODS_GROUP;!function(e){e[e.EXPLAIN_VIDEO=1]="EXPLAIN_VIDEO",e[e.VIDEO=2]="VIDEO",e[e.PICTURE=3]="PICTURE"}(s||(s={})),function(e){e[e.BUY_BTN=1]="BUY_BTN",e[e.TO_DETAIL=2]="TO_DETAIL",e[e.OTHERS=3]="OTHERS",e[e.ADD_CART=4]="ADD_CART"}(c||(c={}))},"5P7O":function(e,t,n){n.d(t,"a",function(){return i}),n.d(t,"b",function(){return a});var r=n("5HXs"),o=n.n(r),i=o()({block:"cashier-pre"}),a=(o()({block:"cashier-pre-copy-link"}),function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return i("flex",t)})},"5ZYk":function(e,t,n){n.d(t,"a",function(){return o}),n.d(t,"b",function(){return i});var r=n("US/N");function o(e){return Object(r.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/getAssetForOrder.json",method:"GET",data:{bookKey:e}})}function i(e){var{bookKey:t,chosenCoupon:n,points:o}=e,i={book_key:t,coupon:{coupon_id:n.id,external_type:n.externalType},point:{points:o.totalPoints}};return Object(r.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/useAsset.json",method:"POST",data:i})}},"5kq5":function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"a",function(){return i});var r=n("US/N");function o(e){return Object(r.requestUseCdn)({path:"/wscgoods/getItemMarqueeRecords.json",data:{alias:e},withCredentials:!0})}function i(e){return Object(r.default)({path:"/wscgoods/detail-api/item/view-count.json",data:{id:e},withCredentials:!0}).then(e=>(null==e?void 0:e.uniqueVisitor)||0)}},"5tkZ":function(e,t,n){n.d(t,"a",function(){return o});var r=n("US/N");function o(){return Object(r.requestUseCdn)({method:"GET",path:"/wscassets/api/security/guarantee/docs",data:{key:"privacy-bill-rule"}})}},"5uB3":function(e,t,n){n.d(t,"a",function(){return i});var r=n("D74h");function o(e){var t=e.body;if("string"==typeof(t=""===t||"\"\""===t?{}:t))try{t=JSON.parse(t)}catch(e){}return"string"==typeof t&&(t={msg:t}),t}class i{static getIns(e,t){return void 0===e&&(e={}),null===i.instance?new i(e,t):i.instance}constructor(e,t){return void 0===e&&(e={}),this.authData=null,this.beatInterval=5e3,this.beatTimeout=1e4,this.maxBeatTimeoutTimes=5,this.beatTimeoutCount=0,this.beatTimer=void 0,this.beatQueue=[],this.ws=null,this.messageCacheList=[],this.requestChannel="mmp",this.cacheable=!0,this.authReady=!1,i.instance||(i.instance=this),Object.assign(this,e),this.ws=t,this.initEvent(),this.ws.connect(),i.instance}destroyed(){this.ws.close()}send(e,t){return void 0===t&&(t={}),this.isReady(t)?(e=function(e,t,n){var o=Math.floor(65536*(1+Math.random())).toString(16).substring(2)+Date.now(),i={reqType:t=t||r.a.NORMAL};return t!==r.a.HEARTBEAT&&(i.version=5,i.body=JSON.stringify(e),i.reqId=o,i.requestChannel=n),i}(e,t.type,this.requestChannel),this.ws.promiseSend(e).then(e=>o(e)).catch(e=>{})):this.needCache(t)?this.cacheMsg({msg:e,options:t}):Promise.reject(new Error("Socket is not ready"))}cacheMsg(e){var t={},n=new Promise((e,n)=>{t.resolve=e,t.reject=n});return this.messageCacheList.push({msgData:e,promiseValue:t}),n}isReady(e){return void 0===e&&(e={}),e.noAuth?!(!this.ws||!this.ws.socket||this.ws.socket.readyState!==this.ws.socket.OPEN):this.authReady}heartBeat(){var e=setTimeout(()=>{this.beatTimeoutCount+=1,this.beatTimeoutCount>this.maxBeatTimeoutTimes&&(this.stopHeartbeat(),this.ws&&this.ws.close(!0))},this.beatTimeout);this.beatQueue.push(e),this.send(null,{type:r.a.HEARTBEAT,noAuth:!0}),this.beatTimer=setTimeout(()=>this.heartBeat(),this.beatInterval)}clearHeartbeatTimeout(){this.beatTimeoutCount=0,this.beatQueue.forEach(e=>{clearTimeout(e)}),this.beatQueue=[]}stopHeartbeat(){clearTimeout(this.beatTimer),this.clearHeartbeatTimeout()}auth(){if(this.authData)try{this.send(this.authData,{type:r.a.AUTO,noAuth:!0}).then(()=>{this.authReady=!0,this.sendCache(),this.ws&&this.ws.eventEmitter.emit("authSuccess")})}catch(e){this.authReady=!1,this.ws&&this.ws.eventEmitter.emit("authFail")}}needCache(e){return"boolean"==typeof e.cacheable?e.cacheable:this.cacheable}sendCache(){this.messageCacheList.length&&(this.messageCacheList.forEach(e=>{var{msgData:t,promiseValue:n}=e,{msg:r,options:o}=t;this.send(r,o).then(e=>{n.resolve(e)},e=>{n.reject(e)})}),this.messageCacheList=[])}initEvent(){this.ws&&(this.ws.eventEmitter.on("open",()=>{this.auth(),this.heartBeat()}),this.ws.eventEmitter.on("close",()=>{this.authReady=!1,this.stopHeartbeat()}),this.ws.eventEmitter.on("packet",e=>{e.reqType===r.a.HEARTBEAT&&this.clearHeartbeatTimeout(),e.reqType!==r.a.MESSAGE&&e.reqType!==r.a.KICKOFF||this.ws&&this.ws.eventEmitter.emit("message",{msg:o(e),reqType:e.reqType})}))}}i.instance=null},"78Jt":function(e,t,n){n.d(t,"a",function(){return s});var r=n("US/N"),o=n("Uol7"),i=function(){return Object(r.default)({origin:"cashier",method:"POST",path:"/wsctrade/uic/contact/getContactList.json",config:o.a,withCredentials:!0})},a=[],s=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&a.length>0?Promise.resolve(a):i().then(function(e){return a=e,e}).catch(function(){return a=[],[]})}},"8/pr":function(e,t,n){n.d(t,"a",function(){return r});n("qYBx");function r(e,t){void 0===t&&(t={});var{orderNo:n,yzGuarantee:r,prePaymentPreparation:o={},orderNos:i}=t,{prepayId:a=""}=o;Array.isArray(i)&&i.forEach(o=>{var i={type:"normal",prepay_id:a,order_no:o,orders_combine_id:n,guarantee_on:r,component:"sku-order-block-submit"},s=function(){var e=getApp(),{adData:t={}}=e.globalData;return t.gdtVid}();s&&(i.click_id=s),e.logger.log({et:"custom",ei:"orderCreate",en:"创建订单",params:i}),function(e,t){var{prePaymentPreparation:n={},yzGuarantee:r}=t,{prepay:o,prepaySuccess:i,prepayId:a=""}=n;o&&e.logger.log({et:"custom",ei:"prepay",en:"预下单",params:{type:i?"success":"error",prepay_id:a,guarantee_on:r}})}(e,t)})}},"8Ulw":function(e,t,n){n.d(t,"a",function(){return s});var r=n("aDHN"),o=n("exEQ"),i=n("xqQ2");class a extends r.a{constructor(){super(o.b,o.c),this.mergeParams({package_name:"@assets-tee-extensions/cashier-pre"}),this.tracker=new i.a({beforeAppshow(){},beforeEnterpage(){},batch:!1,plat:{yai:"cashier"}}),this.tracker.appShow()}}function s(){return new a}},ANY2:function(e,t,n){n.d(t,"a",function(){return u});var r=n("+I+c"),o=n("Fcif"),i=n("exEQ"),a=n("2bgu"),s=["title","url"],c=["showGuarantee"];function u(e){return class extends e{constructor(e){super(Object(o.a)({},e,{type:"PRE",request:i.b})),this.useTypeRouter=!1,this.initialized=!1,this.rantaCtx=e.rantaCtx;var{onPaySuccess:t,onCashierClose:n,onCashierFail:c,onNavigate:u}=e;this.skynet=i.c,t&&this.EE.on("pay-success",t),n&&(this.EE.on("close",n),this.EE.on("quick-close",n)),c&&this.EE.on("cashier-fail",c),a.a.init(),this.EE.on("navigate",e=>{var{title:t,url:n}=e,i=Object(r.a)(e,s);u&&u(),Object(a.b)({url:decodeURIComponent(n),web:{type:"znb",znb:Object(o.a)({},i,{title:t,url:decodeURIComponent(n),skipSafeLink:!0})}})})}startPay(e){if(this.initialized){var t=e||{},{showGuarantee:n}=t,o=Object(r.a)(t,c);this.EE.emit("update-show-guarantee",n),super.startPay(o)}else this.EE.emit("close")}async init(e){this.clear=e.clear,this.toast=e.toast;var t=await n.e("packages/async-main/chunk").then(n.t.bind(null,"sbP3",7));return super.init(e,t).then(e=>(this.initialized=!0,this.rantaCtx.event.emit("cashier:ready"),e)).catch(e=>{throw this.initialized=!0,this.rantaCtx.event.emit("cashier:ready"),e})}}}},APWh:function(e,t,n){n.d(t,"a",function(){return o});var r=n("US/N"),o=e=>Object(r.requestUseCdn)({path:"/wscshop/shop/shop-meta-info.json",method:"GET",data:{kdt_id:e}})},B9AD:function(e,t,n){n.d(t,"a",function(){return r});var r=function(e){return void 0===e&&(e=[]),e[(t=e.length-1,void 0===t&&(t=0),Math.round(Math.random()*t))];var t}},CrLP:function(e,t,n){var r=n("US/N");t.a={getOrderPayPrompt:(e,t)=>(void 0===t&&(t=null),Object(r.default)({path:"/wsctrade/order/pay-prompt-receive.json",data:{kdtId:e,source:t}}))}},D74h:function(e,t,n){n.d(t,"a",function(){return s}),n.d(t,"b",function(){return f});var r=n("9DIb"),o=n.n(r),i=n("jmjq"),a=n.n(i),s=(n("US/N"),{AUTO:7,DROP:21,PICK:22,INIT:28,WAITING:23,ADMIN:34,HEARTBEAT:1,ADMINONLINE:43,TALK:2,NEWTALK:45,OWN:33,HISTORY:3,NORMAL:4,LOST:5,STATUSMAX:39,UNREAD:12,NEW:13,READ:14,MESSAGE:11,KICKOFF:9,FAQ:70,MENU:71,NOTICE:72,READ_MESSAGE:103,NEW_EVENT:104,PAGE_VIEW:105}),c="text",u="faq",d="check_order",l="persistnotice",p="petty_cash_payment",h={[c]:"文本",["image"]:"图片",["card"]:"商品卡片",["link"]:"链接",["notice"]:"通知消息",["voice"]:"语音",["goodsCard"]:"来源商品卡片",[u]:"常见问题",["order_detail"]:"订单信息",["evaluation"]:"满意度评价",["evaluation_miniprogrampage"]:"满意度评价",["video"]:"视频",["fans_persistnotice"]:"粉丝通知消息",[d]:"自助核对订单",["card_text"]:"地址修改",["coupon"]:"优惠券",[p]:"小额打款",["linkcard"]:"图文素材"};function f(e){try{var t="";switch(e.msg_type){case c:case l:t=e.content;break;case u:t=JSON.parse(e.content).message||"[常见问题]";break;case d:t="[请你核对订单信息]";break;case p:try{var{transferAmount:n}=o()(JSON.parse(e.content));t="[补偿金已到账"+a()(n,!0,!1)+"元]"}catch(e){t="[补偿金已到账]"}break;default:t="["+(h[e.msg_type]||"您有新的消息")+"]";}return t}catch(e){return"您有新的消息"}}},D77s:function(e,t,n){n.d(t,"b",function(){return r}),n.d(t,"a",function(){return o});var r=function(e){var{shopConfig:t,soldNum:n}=e,{showBuyRecord:r,goodsDetailSales:o}=t||{},i=r?{show:1,limit:!1}:{show:0,limit:!1};if(o)try{i=JSON.parse(o)||i}catch(e){}if(!i)return n>0;var{show:a=0,limit:s=!1,limit_num:c=0}=i;return 0!=+a&&(s?n>=c:n>0)},o=function(e){return e>99999?"10万+":e}},FyhB:function(e,t,n){n.d(t,"b",function(){return i}),n.d(t,"a",function(){return a});var r=n("US/N"),o=n("WwLc"),i=e=>Object(r.default)({path:"/wscump/visit-gift/join.json",data:{channel:o.d,source:e},method:"POST"}),a=e=>Object(r.default)({method:"GET",path:"/wscump/coupon/coupon_use_redirect.json",data:e})},GaIL:function(e,t,n){var r,o=n("Fcif"),i=n("ONqW"),a=Object(i.a)(),s={pt:"g"};!function(e){e[e.BUY_BTN=1]="BUY_BTN",e[e.TO_DETAIL=2]="TO_DETAIL",e[e.OTHERS=3]="OTHERS"}(r||(r={})),t.a={windowView:function(){null==a||a.log(Object(o.a)({},s,{et:"view",ei:"explain_video_window_view",en:"讲解视频小窗曝光"}))},windowClick:function(){null==a||a.log(Object(o.a)({},s,{et:"click",ei:"explain_video_window_click",en:"讲解视频小窗点击"}))},windowClose:function(){null==a||a.log(Object(o.a)({},s,{et:"click",ei:"explain_video_window_close",en:"讲解视频小窗关闭"}))},itemCardClick:function(e){var{clickType:t}=e;null==a||a.log(Object(o.a)({},s,{et:"click",ei:"explain_video_item_card_click",en:"讲解视频商品卡片点击",params:{type:t}}))},fullScreenView:function(){null==a||a.log(Object(o.a)({},s,{et:"view",ei:"explain_video_fullscreen_view",en:"讲解视频全屏曝光"}))},itemCardBtnView:function(e){var{btnType:t}=e;null==a||a.log(Object(o.a)({},s,{et:"view",ei:"explain_video_item_card_btn_click",en:"讲解视频商品卡片按钮曝光",params:{type:t}}))},goBackClick:function(){null==a||a.log(Object(o.a)({},s,{et:"click",ei:"explain_video_go_back_click",en:"讲解视频返回按钮点击"}))}}},H856:function(e,t,n){n.d(t,"a",function(){return s}),n.d(t,"b",function(){return c});n("qYBx"),n("PKOW");var r=n("YeA1"),{dmc:o}=Object(r.a)();function i(e){return t=>null==e||null==e.test?void 0:e.test(t)}var a=[{name:"addressEdit",pattern:/address-edit/,hashRoute:"#/address-edit",match:i(/address-edit/)},{name:"addressMap",pattern:/address-map/,hashRoute:"#/address-map",match:i(/address-map/)},{name:"addressCity",pattern:/address-city/,hashRoute:"#/address-city",match:i(/address-city/)},{name:"contactEdit",pattern:/contact-edit/,hashRoute:"#/contact-edit",match:i(/contact-edit/)}],s=function(e){var{path:t,query:n}=function(e){var[t,n=""]=e.split("?"),[r,o]=n.split("#");return{path:t,query:r,hash:o}}(e);a.some(e=>{var{hashRoute:n,match:r}=e;if(r(t)){return!0}return!1})},c=async function(e){var t,r,o,i,{display:a,orderCreation:s}=e,c={platform:(null==(t=s.source)?void 0:t.platform)||"mobile",buyer_id:(null==(r=s.buyer)?void 0:r.buyerId)||0,order_receiver_phone:(null==(o=s.buyer)?void 0:o.buyerPhone)||"",book_key:s.bookKey||"",kdtId:(null==(i=s.seller)?void 0:i.kdtId)||0};if(a.enableUseOrderBehaviorParam)return new Promise((e,t)=>{n.e("packages/async-main/chunk").then(n.bind(null,"9RNk")).then(n=>{var{behaviorVerify:r}=n;r({bizType:163,bizData:JSON.stringify(c)||"",onSuccess:t=>e({bizType:163,token:t}),onCancel:()=>t(),onFail:e=>{t()}})})})}},HCk1:function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"a",function(){return r});var r,o={FREE:1,PAY:2};!function(e){e[e.Normal=1]="Normal",e[e.Logo=2]="Logo"}(r||(r={}))},HJxx:function(e,t,n){n.d(t,"b",function(){return r}),n.d(t,"a",function(){return o});var r=e=>{var t=[];return Array.isArray(e)&&e.length&&e.forEach(e=>{e.list&&Array.isArray(e.list)&&e.list.length&&e.list.forEach(e=>{e.enabled&&!e.finished&&"IMPROVEID"!==e.name&&"BINDPHONE"!==e.name&&t.push(e)})}),t},o=e=>(null==e?void 0:e.couponList)&&Array.isArray(null==e?void 0:e.couponList)&&(null==e?void 0:e.couponList.length)||(null==e?void 0:e.presentList)&&Array.isArray(null==e?void 0:e.presentList)&&(null==e?void 0:e.presentList.length)||(null==e?void 0:e.points)>0},"M+i6":function(e,t,n){var r=n("Fcif"),o=n("VmHG"),i=n("tS13"),a=n("Tewj"),s=n("9Eee"),c=n("qYBx"),u=n("YeA1"),d=n("PKOW"),l=n("H856"),p=n("cEp3"),{dmc:h}=Object(u.a)(),f={},v={},m=function(e){return{triggerTradeSubmit(t){var n=Object(s.a)({submitAction:i.c.TRADE_SUBMIT,skuScene:i.b.BUY,skuDirectOrderScene:"sku",supportSkuDirectOrder:this.supportSkuDirectOrder,activityName:null==t?void 0:t.activityName,tradeData:null==t?void 0:t.tradeData});e.event.emit("submit:act",n)},calculateSkuHeight(){a.default.trigger("calculateSkuHeight")},setSkuHeight(e){this.skuHeight=e},setLockState(t){var n,r,o=t,{display:i,goods:a,goodsType:s,address:c,contact:u}=e.data,{isPhysical:d,isVirtualTicket:l}=s;!d||null!=c&&c.id?l&&!u.id&&(o={isLocked:!0,type:"invalid",message:"请选择联系人"}):o={isLocked:!0,type:"invalid",message:"请选择收货地址"};var p=null==i?void 0:i.riskWarnShopPrompt,h=(null==i?void 0:i.prompt)||(null==a||null==(n=a.unavailable)||null==(r=n[0])?void 0:r.unavailableDesc);(p||h)&&(o={isLocked:!(!p&&!h),type:p?"risk":"unavailable",message:p||h}),Object.assign(e.data,{lockState:o}),o.isLocked&&"loading"===o.type&&setTimeout(()=>this.setLockState({isLocked:!1}),1500)},setOrderInfo(t){e.process.invoke("setOrderInfo",{invoker:"sku-order",setter:t})},async fetchShow(){var t;this.setOrderInfo(t=>Object(p.c)(t,e.data)),this.setLockState({isLocked:!0,type:"loading"});try{t=await e.process.invokePipe("fetchShow",{useCustomLoading:!0});var n=await Object(p.a)(t),o=Object(r.a)({},n,{umpDataState:Object(r.a)({},e.data.umpDataState,{goods:n.goods,pay:n.orderPayment})});Object.assign(e.data,o)}finally{this.setLockState({isLocked:!1})}return t},async fetchShowByBookKey(t){var n,{id:o,list:i=[]}=e.data.address||{},a=Object(r.a)({},t,{useCustomLoading:!0,isOverlyingCoupon:!0}),s=i.find(e=>e.id===o);s&&(a.addressId=s.id),this.setLockState({isLocked:!0,type:"loading"});try{n=await e.process.invokePipe("fetchShowByBookKey",a);var c=await Object(p.e)(n);Object.assign(e.data,c)}finally{this.setLockState({isLocked:!1})}return this.setOrderInfo(t=>Object(p.d)(t,e.data)),n},async createOrder(t){var n;this.setLockState({isLocked:!0,type:"loading"}),this.setOrderInfo(t=>Object(p.c)(t,e.data));try{var{display:r,orderCreation:o}=e.data,i=await Object(l.b)({display:r,orderCreation:o});this.setOrderInfo(t=>{var n;return t.behaviorOrderInfo=i,t.config.buyerMsg=(null==(n=e.data.order)?void 0:n.buyerMsg)||"",t.config.isAllowPrivacyWaybill=this.isAllowPrivacyWaybill,t}),n=await e.process.invokePipe("createOrder",{useCustomLoading:!0,confirmRisk:t}),e.data.order={buyerMsg:""},Object.assign(e.data,Object(p.b)(n))}finally{}return n},pay(){this.setLockState({isLocked:!0,type:"loading"});var{orderCreatedData:t,payParams:n,appId:o}=e.data,{showPayResult:i}=t;if(o&&(n.tradeBizExt=Object(r.a)({},n.tradeBizExt,{appId:o})),i)e.process.invoke("goToPaySuccess");else try{e.process.invoke("pay",n)}finally{}},goToPayFail(){var{orderNo:t}=e.data.orderCreatedData;Object(d.f)({pageType:d.b.PAY,type:d.a.NAVIGATE,query:{orderNo:t}})},goToPaySuccess(){var{orderCreatedData:t,payParams:n,orderPayment:r,weappPaySuccessPath:o}=e.data,{showPayResult:i,paymentPreparation:a}=t,{partnerReturnUrl:s}=a,{orderNo:u}=n;if(i)return e.event.emit("sku:hide_order",null),void h.navigate("OrderPayResult",{orderNo:u,request_no:u});var d={order_no:u,pay_result:"success",pay_money:r.realPay},l=getApp().db.set(d),p=o?decodeURIComponent(o):"/packages/order/paid/index",f=c.f.args.add(p,{dbid:l});h.navigate(f)},setOrderAddress(t){this.setOrderInfo(e=>(e.delivery.address=t,e));var{prepareData:n}=e.data;!!n&&0!==Object.keys(n).length&&this.fetchShow()},setOrderItemNum(e){this.setOrderInfo(t=>(t.items[0].num=e,t)),this.fetchShow()},setOrderContact(e){this.setOrderInfo(t=>{var{telephone:n,userName:r}=e;return t.delivery.contacts={recipients:r,tel:n},t})}}},y={payBtnOpt(){return{bookKey:this.bookKey,noneSku:this.noneSku,selectedSkuComb:this.selectedSkuComb,stepperMinLimit:this.stepperMinLimit,stepperMaxLimit:this.stepperMaxLimit}}},b=n("AGZf"),g=[{state:{},getters:{},actions:{}},{state:{bookKey:null,noneSku:!0,selectedSkuComb:null,supportSkuDirectOrder:!1,skuHeight:0,stepperMaxLimit:1,stepperMinLimit:1,hasPreToast:{},themeVars:"",isAllowPrivacyWaybill:!1},getters:y,actions:{onSkuDirectOrderUpdateSku(e){var{noneSku:t,selectedSkuComb:n,quotaLimit:{stepperMinLimit:r,stepperMaxLimit:o}}=e;t&&(n.messages&&(n.messages=[].slice.call(n.messages)),n.priceTags&&(n.priceTags=[].slice.call(n.priceTags)),n.tags&&(n.tags=[].slice.call(n.tags))),this.selectedSkuComb=n,this.stepperMaxLimit=o,this.stepperMinLimit=r,this.noneSku=t},setTradeData(e){var t,{skuId:n}=e,o=null==e||null==(t=e.commonExtra)?void 0:t.preToastDesc,{supportSkuDirectOrder:i,hasPreToast:a}=this,s=!(i&&a[e.skuId]);return i&&!a[n]&&o&&(o&&Object(b.a)(o),this.hasPreToast[n]=!0),Object(r.a)({},e,{isAbleGetCoupons:s})},setBookKey(e){this.bookKey=e},setPrivacyBill(e){this.isAllowPrivacyWaybill=e}}}].reduce((e,t)=>{return void 0===(n=e)&&(n={}),void 0===(o=t)&&(o={}),{state:Object(r.a)({},n.state,o.state),getters:Object(r.a)({},n.getters,o.getters),actions:Object(r.a)({},n.actions,o.actions)};var n,o},{});t.a=e=>Object(o.a)({state:()=>Object(r.a)({},g.state,f),getters:Object(r.a)({},g.getters,v),actions:Object(r.a)({},g.actions,m(e))})},MTtC:function(e,t,n){n.d(t,"c",function(){return r}),n.d(t,"b",function(){return o}),n.d(t,"e",function(){return i}),n.d(t,"d",function(){return a}),n.d(t,"a",function(){return s});var r={AVATAR:1,NAME:2,MOBILE:3,BIRTHDAY:5},o={STRING:0,NUMBER:1,DATE:2,REGION:3,GENDER:4,AVATAR:5,SINGLE_SELECT:7,MULTIPLE_SELECT:8},i={MALE:"1",FEMALE:"2",UNKNOWN:"0"},a={1:"男",2:"女",0:"未知"},s={STANDARD:1,CUSTOM:2}},PBCL:function(e,t,n){var r;n.d(t,"a",function(){return r}),function(e){e[e.Normal=1]="Normal",e[e.Logo=2]="Logo"}(r||(r={}))},"R+y9":function(e,t,n){function r(e){var t,n,r;return void 0===e&&(e={}),null!=(t=e)&&t.delivery&&void 0===(null==(n=e)||null==(r=n.delivery)?void 0:r.expressTypeChoice)&&(e.delivery.expressTypeChoice=0),e}n.d(t,"a",function(){return r})},RC8l:function(e,t,n){var r,o;n.d(t,"b",function(){return r}),n.d(t,"c",function(){return o}),n.d(t,"a",function(){return i}),function(e){e.VALID="valid",e.TYR="try",e.CLOSE="close"}(r||(r={})),function(e){e[e.DONE=4]="DONE",e[e.UNDO=-1]="UNDO",e[e.REJECT=5]="REJECT",e[e.FAIL=99]="FAIL"}(o||(o={}));var i={WSC:"https://help.youzan.com/displaylist/detail_4_4-2-604",RETAIL:"https://help.youzan.com/displaylist/detail_5_5-2-30173"}},SEvj:function(e,t,n){n.d(t,"d",function(){return r}),n.d(t,"c",function(){return o}),n.d(t,"a",function(){return i}),n.d(t,"b",function(){return a});var r={message:"",showCancelButton:!1,confirmButtonText:"我知道了",cancelButtonText:"取消"},o="请确认是否已完成支付",i="CASH_ON_DELIVERY",a="您正在选择货到付款，下单后由商家发货，送货上门并收款。"},T5YU:function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"a",function(){return i});var r=n("US/N");function o(e){return Object(r.requestV2)({path:"/wscgoods/seckill-api/get-question.json?questionId="+e,withCredentials:!0})}function i(e){return Object(r.requestV2)({path:"wscgoods/seckill-api/seckill-question-remind.json",data:e,method:"POST",withCredentials:!0})}},TlkG:function(e,t,n){n.d(t,"a",function(){return r}),n.d(t,"b",function(){return o}),n.d(t,"c",function(){return u}),n.d(t,"d",function(){return d});var r={bargain:1,benefit:3,forceRiseFollower:7,seckill:8,luckyDrawGroup:9},o={bargain:0},i={title:"成为店铺粉丝立享福利价",subTitle:"还能了解最新优惠信息",btnText:"成为粉丝"},a={title:"成为店铺粉丝才能发起砍价",subTitle:"还能了解最新优惠信息",btnText:"成为粉丝"},s={title:"成为店铺粉丝才能参与抽奖",subTitle:"还能了解最新优惠信息",btnText:"成为粉丝"},c={title:"成为店铺粉丝才能购买"};function u(e){var{bizCode:t,bizSubCode:n}=void 0===e?{}:e;return t===r.bargain&&n===o.bargain?"bargain":t===r.benefit?"benefit":t===r.luckyDrawGroup?"luckyDrawGroup":t===r.forceRiseFollower?"forceRiseFollower":t===r.seckill?"seckill":""}function d(e){var{bizCode:t,bizSubCode:n}=e;return t===r.bargain&&n===o.bargain?a:t===r.benefit?i:t===r.luckyDrawGroup?s:t===r.forceRiseFollower&&c}},VbWc:function(e,t,n){var r=n("VgDE");n.d(t,"a",function(){return r.getProtocolData});var o=n("M2Zp");n.d(t,"b",function(){return o.protocolSign})},WoId:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r,o=(r=n("jmjq"))&&r.__esModule?r:{default:r};var i=function(e,t){var n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];return"string"==typeof e&&(e=parseFloat(e)),"string"==typeof t&&(t=parseFloat(t)),(0,o.default)(e+t,n)};t.default=i,e.exports=t.default},WwLc:function(e,t,n){n.d(t,"d",function(){return r}),n.d(t,"f",function(){return o}),n.d(t,"i",function(){return i}),n.d(t,"a",function(){return a}),n.d(t,"j",function(){return s}),n.d(t,"e",function(){return c}),n.d(t,"g",function(){return u}),n.d(t,"c",function(){return d}),n.d(t,"b",function(){return l}),n.d(t,"h",function(){return p}),n.d(t,"k",function(){return h});var r=2,o={ASYNC_SEND:1000030072,BIND_MOBILE:1000030078},i={MONEY:1,DISCOUNT:2,GOODS:3,MEET_GIVE:4},a=1,s={SELF:0,ONE:1,TWO:2,THREE:3,FOUR:4,ERR:99},c={1000030029:"FETCHED",1000030071:"FETCHED",1000030072:"ASYNC"},u={FETCHED:{title:"你已领过该礼包",btnText:"查看详情"},ASYNC:{title:"送你一个优惠礼包",desc:"请在个人中心优惠券列表查看",btnText:"立即查看"},FAIL:{title:"来晚一步，抢光了"}},d={10007:"新人",10008:"进店"},l={NEW:10007,OLD:10008},p={CARD:{KEY:1,VALUE:"card"},CODE:{KEY:2,VALUE:"code"}},h={1:"首页",2:"商详页",3:"社区团购",4:"微页面"}},"Y+cZ":function(e,t,n){var r=n("e5r9");n.d(t,"ActivityName",function(){return r.a});n("sDGD"),n("0HbT"),n("y+Xi")},YMPe:function(e,t,n){n.d(t,"a",function(){return r});var r=()=>({orderCreation:{},display:{},goods:{list:[],unavailable:[]},umpDataState:{order:{},goods:{list:[],unavailable:[]},pay:{},isInCouponOverWhitelist:!1},orderPayment:{},priorUse:{show:!1,enable:!1,protocol:!1,confirm:"0",range:[null,null],reason:[null,null]},payParams:{orderNo:"",cashierSalt:"",cashierSign:"",partnerId:"",prepayId:""},goodsAlias:"",goodsType:{isPhysical:!1,isVirtualTicket:!1},address:{id:0,list:[]},contact:{id:0,list:[]},skuPayChannel:"",excludePayTools:[],weappPaySuccessPath:"",lockState:{isLocked:!1},order:{buyerMsg:"",isAllowPrivacyWaybill:!1}})},ZLeZ:function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"d",function(){return i}),n.d(t,"a",function(){return a}),n.d(t,"c",function(){return s});var r=n("US/N"),o=(e,t,n,o)=>Object(r.default)({path:"/wscgoods/makeuporder/comboList.json",data:{goodsId:e,skuId:t,randomString:n,offlineId:o}}),i=(e,t)=>Object(r.default)({path:"/wscgoods/makeuporder/updateComboPrice.json",method:"POST",data:{goodsList:e,offlineId:t}}),a=e=>Promise.all(e.map(e=>Object(r.default)({path:"/wscshop/trade/cart/goods.json",method:"POST",data:e}).then(()=>({success:!0})).catch(()=>({success:!1})))),s=e=>Object(r.default)({path:"/wsctrade/cart/selectGoods.json",method:"POST",data:e})},ZSrH:function(e,t,n){n.d(t,"a",function(){return r}),n.d(t,"b",function(){return o}),n.d(t,"c",function(){return i});var r=(e,t)=>e.map(e=>({activityId:0,activityType:"",cartBizMarkDTO:{cartBizMark:{tpps:""}},disableSelect:!1,goodsId:e.itemId,kdtId:t,messages:"",num:1,payPrice:e.promotionTotalPrice,skuId:e.skuId,storeId:e.storeId,propertyIds:JSON.stringify(e.propertyIds)})),o=(e,t)=>({activityAlias:"",activityId:0,cartId:e.cartId,goodsId:e.itemId,kdtId:t,skuId:e.skuId}),i=e=>e.map(e=>({itemId:e.itemId,skuId:e.skuId}))},aBxN:function(e,t,n){n.d(t,"c",function(){return a}),n.d(t,"b",function(){return c}),n.d(t,"a",function(){return u});var r=n("Fcif"),o=n("lCVF"),i=n.n(o);function a(e){return!(t=e,n=typeof t,null===t||"object"!==n&&"function"!==n||Object.keys(e).length);var t,n}var s=1;function c(e,t,n){return void 0===e&&(e=0),void 0===n&&(n=0),t===s?{value:i()(e),label:"元",fetchGoodsRange:[n,Math.ceil(1.3*n)]}:{value:e,label:"件"}}function u(e,t){var{meetType:n,originLackValue:o}=t,i=Object.values(e).reduce((e,t)=>n===s?e+t.price*t.num:e+t.num,0);return Object(r.a)({},t,{meet:o-i<0,lackValue:o-i})}},"b+JF":function(e,t,n){n.d(t,"a",function(){return v}),n.d(t,"b",function(){return l});var r={};function o(e){void 0===e&&(e="$uniqueId$"),r[e]||(r[e]=0);var t=++r[e];return"$lodash$"===e?""+t:""+(e+t)}var i,a=n("pthN"),s=(i=function(e,t){return(i=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n])})(e,t)},function(e,t){function n(){this.constructor=e}i(e,t),e.prototype=null===t?Object.create(t):(n.prototype=t.prototype,new n)}),c=function(){return(c=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)};var u,d=function(e){function t(t){var n=e.call(this)||this;if(n.instance=t,!((null==t?void 0:t.onOpen)&&(null==t?void 0:t.onMessage)&&(null==t?void 0:t.onError)&&(null==t?void 0:t.onClose)))throw new Error("get wx socket ins failed, you can pass `socketProviderOption` params to catch log");return t.onOpen(function(e){n.emit("open",e)}),t.onMessage(function(e){n.emit("message",e)}),t.onError(function(e){n.emit("error",e)}),t.onClose(function(e){n.emit("close",e)}),n}return s(t,e),t.prototype.send=function(e){this.instance.send({data:e})},t.prototype.close=function(e,t){try{this.instance.close({code:e,reason:t})}catch(e){}},t.prototype.addEventListener=function(e,t){this.on(e,t)},t.prototype.removeEventListener=function(e,t){this.off(e,t)},Object.defineProperty(t.prototype,"readyState",{get:function(){return this.instance.readyState},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"CLOSED",{get:function(){return this.instance.CLOSED},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"CLOSING",{get:function(){return this.instance.CLOSING},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"CONNECTING",{get:function(){return this.instance.CONNECTING},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"OPEN",{get:function(){return this.instance.OPEN},enumerable:!1,configurable:!0}),t}(a.EventEmitter),l={DOM:{connect:function(e,t){return new WebSocket(e,t)}},WEAPP:{connect:function(e,t,n){var r=function(e,t,n){return void 0===n&&(n={}),wx.connectSocket(c({url:e,protocols:t},n))}(e,t,n);return new d(r)}}};!function(e){e[e.Normal=0]="Normal",e[e.Stop=1]="Stop",e[e.Immediate=2]="Immediate"}(u||(u={}));var p={proto:[],maxRetryAttempts:10,beatInterval:3e4,beatTimeout:2e4,maxBeatTimeoutTimes:2,tryInterval:2e3,maxTryInterval:3e4,tryAccelerate:2,connectTimeout:2e3,mapRequestId:function(e){return e.requestId},mapResult:function(e){return 200===e.args.code},socketProvider:l.DOM},h=function(){function e(e){var t=this;if(void 0===e&&(e={}),this.socket=null,this.reconnectStrategy=u.Normal,this.connectTimer=null,this.reconnectTryCount=0,this.reconnectDelayTimer=null,this._onClose=function(e){t.connectTimer&&clearTimeout(t.connectTimer),t.socket&&(t._removeAllEventListeners(),t.socket=null),t.eventEmitter.emit("close",e),t._reconnect()},this._onMessage=function(e){t.eventEmitter.emit("packet",function(e){try{return JSON.parse(e)}catch(e){return""}}(e.data))},this._onError=function(e){t.connectTimer&&clearTimeout(t.connectTimer),t.socket&&(t._removeAllEventListeners(),t.socket=null),t.eventEmitter.emit("error",e),t._reconnect()},this._onOpen=function(e){t.connectTimer&&(clearTimeout(t.connectTimer),t.connectTimer=null),t.eventEmitter.emit("open",e)},!e.url)throw new Error("url not set");Object.defineProperty(this,"eventEmitter",{enumerable:!1,configurable:!1,value:new a}),this.option=Object.assign({},p,e)}return e.prototype.connect=function(){var e=this;this.eventEmitter.emit("connecting"),this.socket=this.option.socketProvider.connect(this.option.url,this.option.proto,this.option.socketProviderOption||{}),this.socket.addEventListener("close",this._onClose),this.socket.addEventListener("message",this._onMessage),this.socket.addEventListener("error",this._onError),this.socket.addEventListener("open",this._onOpen),this.connectTimer=setTimeout(function(){e.socket&&e.socket.close(4020,"connect timeout")},this.option.connectTimeout),this.reconnectStrategy===u.Immediate&&(this.reconnectStrategy=u.Normal)},e.prototype.delayReconnect=function(){this.reconnectStrategy=u.Normal,this.reconnectTryCount=0,this._doClose()},e.prototype.reconnect=function(){this.reconnectStrategy=u.Immediate,this.reconnectTryCount=0,this._doClose()},e.prototype.close=function(e,t,n){void 0===e&&(e=!1),void 0===t&&(t=1e3),void 0===n&&(n="normal close"),this.reconnectStrategy=e?u.Normal:u.Stop,this._doClose(t,n)},e.prototype.send=function(e){if(!this.socket)throw new Error("websocket is null, call connect before send message");if(this.socket.readyState!==this.socket.OPEN)throw new Error("websocket is not ready, state is '"+this.socket.readyState+"'");this.socket.send(JSON.stringify(e))},e.prototype._doClose=function(e,t){void 0===e&&(e=1e3),void 0===t&&(t="normal close"),this.socket&&this.socket.readyState!==this.socket.CLOSING&&this.socket.readyState!==this.socket.CLOSED&&this.socket.close(e,t)},e.prototype._reconnect=function(){this.reconnectStrategy===u.Stop?this.eventEmitter.emit("stop"):this.option.maxRetryAttempts&&this.reconnectTryCount>=this.option.maxRetryAttempts?(this.eventEmitter.emit("error","Reconnect attempts more than maxRetryAttempts"),this.eventEmitter.emit("stop")):(this.eventEmitter.emit("reconnect"),this.reconnectStrategy===u.Immediate?this.connect():this._delayedConnect())},e.prototype.getDelay=function(e){var t=e.tryInterval*Math.pow(e.tryAccelerate,this.reconnectTryCount);return t>e.maxTryInterval?e.maxTryInterval:t},e.prototype._delayedConnect=function(){var e=this;this.reconnectDelayTimer&&(clearTimeout(this.reconnectDelayTimer),this.reconnectDelayTimer=null),this.reconnectTryCount+=1,this.reconnectDelayTimer=setTimeout(function(){e.connect()},this.getDelay(this.option))},e.prototype._removeAllEventListeners=function(){this.socket&&(this.socket.removeEventListener("close",this._onClose),this.socket.removeEventListener("message",this._onMessage),this.socket.removeEventListener("error",this._onError),this.socket.removeEventListener("open",this._onOpen))},e.prototype.on=function(e,t,n){return this.eventEmitter.on(e,t,n),this},e.prototype.addListener=function(e,t,n){return this.eventEmitter.addListener(e,t,n),this},e.prototype.once=function(e,t,n){return this.eventEmitter.once(e,t,n),this},e.prototype.off=function(e,t,n,r){return this.eventEmitter.off(e,t,n,r),this},e.prototype.removeListener=function(e,t,n,r){return this.eventEmitter.removeListener(e,t,n,r),this},e.prototype.removeAllListeners=function(e){return this.eventEmitter.removeAllListeners(e),this},e}(),f=function(){var e=function(t,n){return(e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n])})(t,n)};return function(t,n){function r(){this.constructor=t}e(t,n),t.prototype=null===n?Object.create(n):(r.prototype=n.prototype,new r)}}(),v=function(e){function t(t){void 0===t&&(t={});var n=e.call(this,t)||this;return n.promiseMap=new Map,n.eventEmitter.on("packet",function(e){var t=n.option.mapRequestId(e);if(t&&n.promiseMap.has(t)){var r=n.promiseMap.get(t),o=r.resolve,i=r.reject;n.promiseMap.delete(t),!0===n.option.mapResult(e)?o(e):i(e)}}),n.eventEmitter.on("close",function(){n.rejectAll()}),n}return f(t,e),t.prototype.rejectAll=function(){this.promiseMap.forEach(function(e){e.reject("reject by close")}),this.promiseMap=new Map},t.prototype.promiseSend=function(e,t){var n=this;void 0===t&&(t=this.option.timeout);var r=this.option.mapRequestId(e);return new Promise(r?function(o,i){n.promiseMap.set(r,{resolve:o,reject:i}),"number"==typeof t&&t&&setTimeout(function(){return i("timeout")},t),n.send(e)}:function(t){n.send(e),t(!0)})},t}(h);function m(e,t){return e.cId===t.cId&&e.mId===t.mId&&e.mv===t.mv}var y={login:{cId:0,mId:1,mv:1},heartbeat:{cId:998,mId:998,mv:1},sendMessage:{cId:1,mId:7,mv:1},messageAck:{cId:1,mId:6,mv:1},fetchMessageHistory:{cId:1,mId:5,mv:1},passivityLogout:{cId:0,mId:2,mv:0},receiveMessage:{cId:1,mId:2,mv:1}};function b(e){for(var t in y)if(m(e,y[t]))return t;return null}var g=function(){var e=function(t,n){return(e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n])})(t,n)};return function(t,n){function r(){this.constructor=t}e(t,n),t.prototype=null===n?Object.create(n):(r.prototype=n.prototype,new r)}}(),O=function(){return(O=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},E=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(n[r[o]]=e[r[o]])}return n};!function(e){function t(t,n){void 0===n&&(n={});var r=e.call(this,n)||this;return r.login=t,r.auth="none",r.heartbeatTimer=null,r.heartbeatQueue=[],r.timeoutCount=0,r._onPacket=function(e){var t=b(e);switch(t){case"passivityLogout":r.auth="passivityLogout",r.close(!1);case"login":case"receiveMessage":r.eventEmitter.emit(t,e.args);break;case"heartbeat":r.eventEmitter.emit(t,e);}},r._onHeartbeat=function(){r.clearHeartbeat()},r.verifyLogin(),r.on("open",function(){r.sendAuth(),r.startHeartbeat()}),r.on("connecting",function(){return r.auth="none"}),r.on("reconnect",function(){return r.auth="none"}),r.on("packet",r._onPacket),r.on("heartbeat",r._onHeartbeat),r.on("error",function(){r.auth="none",r.stopHeartbeat()}),r.on("close",function(){r.auth="none",r.stopHeartbeat()}),r}g(t,e),t.prototype.verifyLogin=function(){if(e=this.login.userId,"string"!=(t=typeof e)&&("object"!=t||null==e||Array.isArray(e)||"[object String]"!=Object.prototype.toString.call(e)))throw new Error("userId 必须是字符串");var e,t;if(this.login.userId.length>128)throw new Error("userId 不能超过128字符")},t.prototype.sendAuth=function(){var e=this;if("none"!==this.auth)throw new Error("Auth already "+this.auth);this.eventEmitter.emit("authing"),this.auth="authing",this.once("login",function(t){200===t.code?(e.auth="success",e.eventEmitter.emit("authSuccess",t)):(e.auth="fail",e.eventEmitter.emit("authFail",t))}),this.send(O(O({version:1},y.login),{requestId:o("login-"),args:this.login}))},t.prototype.clearHeartbeat=function(){this.timeoutCount=0;for(var e=0,t=this.heartbeatQueue;e<t.length;e++){var n=t[e];clearTimeout(n)}this.heartbeatQueue=[]},t.prototype.sendHeartbeat=function(){var e=this,t=o("hearbeat-");if(this.socket&&this.socket.readyState===this.socket.OPEN){var n=setTimeout(function(){e.timeoutCount+=1,e.timeoutCount>e.option.maxBeatTimeoutTimes&&e.close(!0)},this.option.beatTimeout);this.heartbeatQueue.push(n),this.send(O(O({},y.heartbeat),{version:1,requestId:t})),this.heartbeatTimer=setTimeout(function(){return e.sendHeartbeat()},this.option.beatInterval)}},t.prototype.startHeartbeat=function(){this.sendHeartbeat()},t.prototype.stopHeartbeat=function(){this.heartbeatTimer&&clearTimeout(this.heartbeatTimer),this.heartbeatTimer=null,this.clearHeartbeat()},t.prototype.sendMessage=function(e){var t=e.to,n=e.content,r=e.msgType,i=E(e,["to","content","msgType"]),a=O(O(O({},y.sendMessage),{version:1,args:{to:t,content:n,msgType:r},requestId:o("message-")}),i);return this.promiseSend(a).then(function(e){return e.args})},t.prototype.fetchHistory=function(e){var t=e.userId,n=e.msgId,r=e.limit,i=void 0===r?10:r,a=E(e,["userId","msgId","limit"]);return this.promiseSend(O(O(O({},y.fetchMessageHistory),{version:1,args:{userId:t,msgId:n,limit:i},requestId:o("fetch-history-")}),a)).then(function(e){return e.args})}}(v)},cEp3:function(e,t,n){n.d(t,"f",function(){return i}),n.d(t,"e",function(){return a}),n.d(t,"a",function(){return s}),n.d(t,"b",function(){return c}),n.d(t,"d",function(){return p}),n.d(t,"c",function(){return h});var r=n("Fcif");function o(e,t){void 0===t&&(t={});var n=t;try{n=JSON.parse(e)}catch(e){}return n}var i=e=>{var t,n,i,a,s,c;return Object(r.a)({},(a=o(((null==(t=window)?void 0:t._global)||{}).riskWarnShop),s=null!=a&&null!=(n=a.data)&&n.match?null==a||null==(i=a.data)?void 0:i.note:"",c={isLocked:!0,type:"risk",message:s},s?{lockState:c}:{}),{goodsAlias:e.alias,goodsType:{isPhysical:!!e.isPhysical,isVirtualTicket:!!e.isVirtualTicket}})};async function a(e){var t,{orderCreation:n,isInCouponOverWhitelist:o}=e,i=e["@cashier/prior-use"];null==n?void 0:n.newCouponProcess,n.source.bookKey;var a,c=(null==(t=n.config)?void 0:t.paymentSuccessRedirect)||"";c&&!c.startsWith("http")&&(null==(a=n.config)||delete a.paymentSuccessRedirect);var u=await s(e),d=Object(r.a)({},u,{orderCreation:n,weappPaySuccessPath:c,umpDataState:{order:n,goods:u.goods,pay:u.orderPayment,isInCouponOverWhitelist:o}});return i&&(d.priorUse=i),d}async function s(e){var t,{displayConfig:n,tradeConfirmation:r}=e,{orderItems:o=[],unavailableItems:i=[],fansBenefit:a,orderPayment:s,extra:c}=r,u=(null==c||null==(t=c.EXCLUDE_PAY_TOOL)?void 0:t.split(","))||[],d=(null==s?void 0:s.orderPromotions)||[];if(a&&0!==Object.keys(a).length){var{name:l,title:p,value:h}=a,f={promotionTypeName:l,promotionDesc:p,decrease:h};d.push(f)}return s.orderPromotions=d,{display:n,goods:{list:o,unavailable:i},orderPayment:s,excludePayTools:u}}function c(e){var{orderNo:t,prePaymentPreparation:n}=e,{cashierSalt:r,cashierSign:i,partnerId:a,prepayId:s,bizExt:c}=n;return{payParams:{orderNo:t,cashierSalt:r,cashierSign:i,partnerId:a,prepayId:s,tradeBizExt:o(c)}}}var u=(e,t)=>{var n,o=Object(r.a)({},e.extensions||{},{IS_OPTIMAL_SOLUTION:"true"},(()=>{var{priorUse:e}=t;return e.show&&e.enable?{IS_SELECTED_PRIOR_USE_PAY_WAY:"1"===e.confirm?"1":"0"}:{}})(),{IS_SELECT_PRESENT:"0",SELECTED_PRESENTS:"[]"}),i=getApp().logger.getGlobal()||{},a=i.context||{},s=i.env||{},c=a.weapp_version,u=s.version+"-"+c;try{n=JSON.parse(o.BIZ_ORDER_ATTRIBUTE||"{}")}catch(e){return o}return n=Object(r.a)({},n,{APP_VERSION:u}),o.BIZ_ORDER_ATTRIBUTE=JSON.stringify(n),o},d=(e,t,n)=>{var{chosenCoupon:o={},chosenCoupons:i=[]}=t,a={};o.id&&(a.id=t.externalId||o.id,a.couponType=o.type,a.outerCoupon=t.externalId?1:0);var s={coupons:[]};return i.length?s.coupons=i.map(e=>{var r=t.externalId||e.id,o=n.findIndex(e=>e===r);return{id:r,couponType:e.type,outerCoupon:t.externalId?1:0,systemChoose:!1,chosenOrder:o}}):o.id&&(s.coupons=[Object(r.a)({},a,{systemChoose:!1,chosenOrder:0})]),Object(r.a)({},e.ump,{coupon:a,multiCoupon:s})},l=(e,t)=>{var n,o,{delivery:i}=e,{goodsType:a,address:s,contact:c}=t;if(a.isPhysical){var u=s.list.find(e=>e.id===s.id)||{};i.address=(n=u,o=Object(r.a)({},n),n.id&&(o.addressId=n.id),n.houseNumber&&(o.addressDetail+=" "+n.houseNumber),n.lat&&n.lon&&(o.lat+="",o.lon+=""),o),i.contacts&&delete i.contacts}else{var d=c.list.find(e=>e.id===c.id)||{},{telephone:l,userName:p}=d;i.contacts={recipients:p,tel:l},i.address&&delete i.address}return i},p=(e,t)=>{var{couponModel:n,orderedChosenCoupons:o}=t,i=Object(r.a)({},e,{delivery:l(e,t),ump:d(e,n,o)});return i.source.orderMark="wx_shop",i.source.platform="weapp",i},h=(e,t)=>{var{orderPayment:n,orderCreation:o,couponModel:i,goods:a,orderedChosenCoupons:s}=t,{items:c}=e;c.forEach(e=>{if(e.extensions||(e.extensions={}),13===i.chosenCoupon.groupType){var t=a.list.find(e=>e.itemId===i.chosenCoupon.optimalPreferentialOrderItemIds[0])||{},{outerItemId:n}=t;n&&+n==+e.extensions.OUTER_ITEM_ID&&(e.extensions.USE_GOODS_EXCHANGE_COUPON="1")}});var p=Object(r.a)({},e,{delivery:l(e,t),items:c,ump:d(e,i,s),newCouponProcess:!0,confirmTotalPrice:n.realPay,extensions:Object(r.a)({},o.extensions,u(e,t)),cloudOrderExt:{extension:{}}});return p.config.isFromItemDetail=!0,p}},cS3X:function(e,t,n){var r=n("taYb"),o=n("US/N"),i=n("lgMb"),a=n("rIfD");t.a={exchangeCoupon:a.a,fetchPlusBuy:(e,t)=>{var n,r,i,a,s,c,u;return Object(o.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/plusBuy.json",method:"POST",data:{kdtId:null==e||null==(n=e.order)||null==(r=n.seller)?void 0:r.kdtId,offlineId:null==e||null==(i=e.order)||null==(a=i.seller)?void 0:a.storeId,activityId:(null==e||null==(s=e.display)||null==(c=s.plusBuyComponent)?void 0:c.activityId)||0,expressTypeChoice:t?1:null==e||null==(u=e.postage)?void 0:u.currentExpressType}})},fetchSkuData:e=>{var t,{alias:n,order:a}=e;return Object(o.requestV2)({origin:"cashier",method:"GET",path:"/wsctrade/fetch-sku.json",data:{alias:n,offlineId:(null==a||null==(t=a.seller)?void 0:t.storeId)||""}}).then(e=>r.a.toCamelCase(e)).catch(e=>{throw Object(i.b)(e,{message:"商品信息获取失败，请稍后重试"}),e})},getAddsOnePageDetail:e=>Object(o.default)({path:"/wscump/adds-on-page/get-detail.json",data:e,withCredentials:!0}),getPostageConfigList:()=>Object(o.default)({origin:"cashier",method:"GET",path:"/wscump/trade/postage-config-list.json"}),queryOrderPreparation:e=>Object(o.default)({origin:"cashier",method:"GET",data:e,path:"/pay/wsctrade/order/buy/query-order-preparation.json"})}},dBcf:function(e,t,n){n.d(t,"a",function(){return r});var r={1:"待生效",2:"已生效",3:"已失效"}},ddKh:function(e,t,n){n.d(t,"e",function(){return r}),n.d(t,"b",function(){return o}),n.d(t,"a",function(){return i}),n.d(t,"c",function(){return a}),n.d(t,"d",function(){return s});var r=1177,o=200,i={value:"",miniValue:"",isNewSend:void 0,useThresholdCopywriting:""},a="live-coupon-icon",s="live-coupon-popup"},ddwB:function(e,t,n){n.d(t,"a",function(){return i});var r=n("US/N");var o=n("RC8l");async function i(){var{certStatus:e,lifecycleStatus:t,validBeginTime:n,isWsc:i,currentTime:a,supportShopVisibleDialog:s,certDialogEffectiveTime:c}=await Object(r.default)({method:"GET",path:"/wscshopcore/shop-cert/getShopCertStatus.json",origin:"yzh5",withCredentials:!0});return e!==o.c.DONE&&s?t!==o.b.VALID||a<n+12096e5||t===o.b.VALID&&n<c?{isShow:!1,status:e}:{isShow:!0,status:e,isWsc:i}:{isShow:!1,status:e}}},e5r9:function(e,t,n){var r;n.d(t,"a",function(){return r}),function(e){e.GOODS="goods",e.DISCOUNT="discount",e.POINTS="points",e.GROUPON="groupOn",e.LADDER_GROUPON="ladderGroupOn",e.AUCTION="auction",e.TUAN="tuan",e.F_CODE="fCode",e.TIMELIMITED_DISCOUNT="timelimitedDiscount",e.PRESENT="presentExchange",e.SECKILL="seckill",e.DEPOSIT_EXPANSION="depositExpansion",e.HELP_DEPOSIT_EXPANSION="helpDepositExpansion",e.HELPCUT="helpcut",e.IN_SOURCING_FISSION="inSourcingFission",e.LIMITED_SECKILL="limitedSeckill",e.GIFT="gift"}(r||(r={}))},fdBb:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r,o=(r=n("jmjq"))&&r.__esModule?r:{default:r};var i=function(e,t){var n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];return"string"==typeof e&&(e=parseFloat(e)),"string"==typeof t&&(t=parseFloat(t)),(0,o.default)(e-t,n)};t.default=i,e.exports=t.default},h1PR:function(e,t,n){n.d(t,"a",function(){return s}),n.d(t,"d",function(){return c}),n.d(t,"b",function(){return u}),n.d(t,"c",function(){return d});var r=n("Fcif"),o=n("US/N"),i=n("HCk1"),a=n("MTtC"),s=e=>{var t,n=null==(t=e.find(e=>e.dataType===a.b.GENDER?e.isRequired&&(!e.value||e.value===a.e.UNKNOWN):!e.value&&e.isRequired))?void 0:t.name;return!!n&&"请补充"+n+"信息"};function c(e){var t=function(e){var{scene:t=i.b.PAY}=e,n=e.pageQuery||{},r=["NEW_SALES_KDTID","RECRUIT_ENTRANCE","RECRUIT_MEMBER_TYPE","RECRUIT_SRC"];t===i.b.FREE&&(r=r.concat(["sales_id","sales_ch","from_source","fromBiz","from_params","member_src_way","member_src_channel","referee_id","referee_scene"]));var o,a=(o=n,r.reduce((e,t)=>(t in o&&(e[t]=o[t]),e),{}));return"true"===n.IS_SALES&&n.NEW_SALES_ID&&(a.IS_SALES=n.IS_SALES,a.NEW_SALES_ID=n.NEW_SALES_ID),a.from_params||(a.from_params=function(e){if(e.getLogParamsFunc&&"function"==typeof e.getLogParamsFunc){var t=e.getLogParamsFunc(),{from_params:n}=(null==t?void 0:t.context)||{};return n}}(e)),a}(e),n=e.pageQuery||{},{from_params:a}=n,s={salesId:t.NEW_SALES_ID,salesKdtId:t.NEW_SALES_KDTID};return s.salesId&&s.salesKdtId?Object(o.default)({path:"/wscuser/shopping-guide/api/bindRelation.json",data:Object(r.a)({},s,{fromParams:a}),method:"POST"}).catch(()=>{}):Promise.resolve()}var u=e=>{var t=e.customerAttributes||[];if(Array.isArray(t))return 0===t.filter(e=>e.dataType===a.b.GENDER?!(!e.isRequired||(!e.value||e.value!==a.e.UNKNOWN)&&e.value):!(!e.isRequired||e.value)).length},d=e=>e.filter(e=>e.isChange&&e.isEditable)},h1zt:function(e,t,n){function r(e,t){void 0===t&&(t=2);for(var n=e+"";n.length<t;)n="0"+n;return n}function o(e,t){if(void 0===t&&(t="date"),!e)return"";var n=e.getFullYear(),o=e.getMonth()+1,i=e.getDate(),a=n+"-"+r(o)+"-"+r(i);if("datetime"===t){var s=e.getHours(),c=e.getMinutes();a+=" "+r(s)+":"+r(c)}return a}n.d(t,"a",function(){return o})},icCW:function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"d",function(){return i}),n.d(t,"c",function(){return a}),n.d(t,"a",function(){return s});var r=n("US/N");function o(e){return Object(r.default)({path:"/wscump/common/follow-report.json",method:"POST",data:e})}function i(e){return Object(r.default)({path:"/wscump/common/qr-code.json",data:e})}function a(e){return Object(r.default)({path:"/wscump/common/get-fans-article.json",data:e})}function s(e){return Object(r.default)({path:"/wscump/common/check-need-follow.json",data:e})}},jggy:function(e,t,n){n.d(t,"a",function(){return o}),n.d(t,"b",function(){return i});var r=n("US/N");function o(e){return Object(r.default)({method:"GET",path:"/wscuser/member/fast-join-result",data:e})}function i(){return Object(r.default)({method:"GET",path:"/wscuser/scrm/api/ump/getMissionListV2.json"})}},kROM:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r,o=(r=n("jmjq"))&&r.__esModule?r:{default:r};var i=function(e,t){var n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];return"string"==typeof e&&(e=parseFloat(e)),"string"==typeof t&&(t=parseFloat(t)),(0,o.default)(e*t,n)};t.default=i,e.exports=t.default},mXrz:function(e,t,n){n.d(t,"a",function(){return u}),n.d(t,"b",function(){return d});var r=n("DXqK"),o=n("9ZMt"),i=n("WwLc"),a=e=>e.map(e=>{var{couponId:t,title:n,activityType:o,preferentialMode:a,thresholdCopyWriting:s,dateType:c,fetchId:u,activityTypeGroup:d,validTimeCopywriting:l}=e,{value:p,unit:h}=(e=>{var t,n,r="";switch(e.preferentialMode){case i.i.MONEY:n=e.value?e.value/100:e.minValue/100+"~"+e.maxValue/100,r="元";break;case i.i.DISCOUNT:n=e.value/10,r="折";break;case i.i.GOODS:n="兑换券";break;case i.i.MEET_GIVE:n=e.preferentialShortCopyWriting||(null==(t=e.preferentialCopyWriting)?void 0:t.split("，")[1]);break;default:r="元",n=e.value/100;}return{value:n,unit:r}})(e),f=((e,t)=>{var n=String(e).length;return t===i.i.GOODS?22:t===i.i.MEET_GIVE?Math.max(12,26-2*n):n<5?26:5===n?22:6===n?18:12})(p,a),v="";return v=c===i.a?Object(r.d)(e.validStartTime,"YYYY.MM.DD")+"-"+Object(r.d)(e.validEndTime,"YYYY.MM.DD"):"领到券"+(0===e.relativeValidTimeBeginInterval?"当":"次")+"日起"+e.relativeValidTimeDuration+"天内有效",{value:p,unit:h,couponId:t,fetchId:u,title:n,activityType:o,condition:s,time:l||v,size:f,activityTypeGroup:d}}),s=e=>e.some(e=>1!==e.preferentialMode),c=e=>{var t=0;return e.forEach(e=>{t+=e.value||e.maxValue}),t/100},u=(e,t,n)=>{if(n||!e){var r=o.default.getEnv(),u=i.e[n]||"FAIL",d=i.g[u];if(d.showType=i.j.ERR,d.btnText){var l;switch(r){case"weapp":l="/packages/user/coupon/list/index";break;default:l="/pages/web-view/index?url=https%3A%2F%2Fh5.youzan.com%2Fwscump%2Fcoupon%2Fcollection%3Fkdt_id%3D491391";}d.link=l}return d}var{activityInfo:p,sendImmediatelyCoupons:h,sendAfterPayCoupons:f}=e,{shopName:v,showType:m=i.j.ONE,imageUrl:y,color:b,appIdentity:g,participateFrequency:O}=p,{title:E,subTitle:S,totalMoney:T}=((e,t,n)=>{var r=e.length,o=t.length,a="",u="",d=0;if(r){var l=s(e);d=l?0:c(e),a=l?"送你"+i.c[n]+"红包":"送你"+d+"元红包"}if(o){var p="购买消费后"+(r?"再":"")+"送",h=s(t)?""+p+o+"张券":""+p+c(t)+"元";a=r?a:h,u=r?h:""}return{title:a,subTitle:u,totalMoney:d}})(h,f,g),I=a(h),k=a(f),_=m===i.j.SELF?"background: "+b+";":"",C=I.length||m!==i.j.THREE?"":"small-title",w=g===i.b.NEW?"新客进店礼包在首次进店时发放，":"老客进店礼包每"+O+"天进店时发放";return{title:E,fetchedCoupons:I,subTitle:S,payCoupons:k,kdtId:t,showType:m,imageUrl:y,color:b,style:_,hasCoupon:!0,titleClass:C,useSelfStyle:m===i.j.SELF,shopName:v,typeRule:w,totalMoney:T}},d={scene:"coupon_notice_scene",subscribePage:"商详页",subscribeType:"进店有礼",authorizationType:"coupon",windowType:"micro_visit_gift"}},n7Ns:function(e,t,n){t.a=class{constructor(){this.count=0}provide(){this.count++}consume(){this.count=Math.max(0,this.count-1)}clear(){this.count=0}isEmpty(){return 0===this.count}getCount(){return this.count}}},okrm:function(e,t,n){var r=n("BANk"),o=n("US/N");function i(e){return Object(o.default)({origin:"h5",path:"/wscshop/token/upload-image.json",method:"GET"}).then(t=>{!function(e,t){var n={};n.file=e,n.token=t;var r=e.split(".");r.length>1&&(n["x:ext"]="."+r[r.length-1]),function(e){void 0===e&&(e={});var t="";for(var n of Object.keys(e)){t+="\r\n--XXX\r\nContent-Disposition: form-data; name=\""+n+"\"\r\n\r\n"+e[n]}}(n)}(e,t.token);return function(e,t,n){return new Promise((e,o)=>{Object(r.a)({url:"https://up.yzcdn.cn/",filePath:t,fileType:"image",fileName:"file",name:"file",formData:{token:n,"x:skip_save":1},success:t=>{try{t=JSON.parse(t.data)}catch(e){o(e)}0==+t.code?e(t):o(t)},fail:e=>{o(e)}})})}(0,e,t.token)})}t.a=function(e,t){return void 0===t&&(t={}),new Promise((t,n)=>{i(e).then(t).catch(n)})}},ol0k:function(e,t,n){n.d(t,"a",function(){return i});var r=n("TlkG"),o=n("icCW");function i(e){void 0===e&&(e={});var{activityType:t,activityKey:n,followWays:i=[],threshold:a,useFollow:s}=e,c=r.a[t];if(i&&i.length||i.push(1),c===r.a.seckill&&(!s||s&&!i.includes(2)))return{needFollow:!1};if(c===r.a.luckyDrawGroup&&!a)return{needFollow:!1};var u=r.b[t]||0;return Object(o.a)({bizCode:c,bizSubCode:u,channel:1,activityKey:n}).then(e=>({needFollow:e,extraData:{bizCode:c,bizSubCode:u,activityKey:n}}))}},ovI7:function(e,t,n){n.d(t,"a",function(){return d});var r=n("NHEX"),o=n.n(r),i=n("9DIb"),a=n.n(i),s=(n("tS13"),function(){return(s=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)}),c={showPrice:"",price:0,pointsPrice:0,oldPrice:0,priceTitle:"",notShowPriceTitle:!1,soldNum:0,stockNum:0};function u(e){return void 0===e&&(e=[]),e.reduce(function(e,t){var n;return s(s({},e),((n={})[t.skuId]=t,n))},{})}function d(e,t){void 0===e&&(e={}),void 0===t&&(t=null);var n=e.props,r=void 0===n?[]:n,i=e.messages,d=void 0===i?[]:i,l=e.skus,p=void 0===l?[]:l,h=e.hideStock,f=void 0!==h&&h,v=[],m=s(s({},c),{hideStock:f,tree:r,list:v,messages:d}),y=u(e.skuPrices),b=u(e.skuStocks);if(t){var g=u(t.skuPrices),O=u(t.skuStocks);v=p.map(function(e){var t=e.skuId,n=y[t].price,r=O[t];r&&r.disable&&(r=s(s({},r),{stockNum:0}));var o=g[t];return o&&o.price>0&&(o=s(s({},o),{notShowPriceTitle:o.price>=n})),s(s(s(s(s(s({},c),e),{oldPrice:n}),o),r),{id:t})}),m=s(s(s(s({},m),t.spuStock),t.spuPrice),{collectionId:o()(t,"spuStock.skuId",0),collectionPrice:o()(t,"spuPrice.price",0),oldPrice:o()(e,"spuPrice.price",0),list:v})}else v=p.map(function(e){var t=e.skuId;return s(s(s(s(s(s({},c),e),{oldPrice:0}),y[t]),b[t]),{id:t})}),m=s(s(s(s({},m),e.spuStock),e.spuPrice),{collectionId:o()(e,"spuStock.skuId",0),collectionPrice:o()(e,"spuPrice.price",0),list:v});var E=1/0,S=0,T=1/0,I=0,k=0===m.list.length;return k?(m.collectionPrice=E=S=m.price,T=I=m.oldPrice||0):(m.stockNum=m.list.reduce(function(e,t){return e+(t.stockNum||0)},0),m.list.forEach(function(e){e.disable||m.stockNum>0&&0===e.stockNum||(E=Math.min(E,e.price),S=Math.max(S,e.price),T=Math.min(T,e.oldPrice),I=Math.max(I,e.oldPrice))}),m.price=E||S||0,m.oldPrice=T||I||0),m.price=m.price||E||S||0,isFinite(I)||(I=0),m.oldPrice=m.oldPrice||T||I||0,a()(s(s({},m),{noneSku:k,minPrice:E,maxPrice:S,minVipSavedPrice:1/0,maxVipSavedPrice:0,isAllVipPriceAdvantage:0,oldMinPrice:T,oldMaxPrice:I}))}},pg5i:function(e,t,n){n.d(t,"a",function(){return o});var r=n("US/N");function o(e){return Object(r.default)({method:"POST",path:"/wscump/helpcut/recommend-response.json",data:e})}},pthN:function(e,t,n){var r=Object.prototype.hasOwnProperty,o="~";function i(){}function a(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function s(e,t,n,r,i){if("function"!=typeof n)throw new TypeError("The listener must be a function");var s=new a(n,r||e,i),c=o?o+t:t;return e._events[c]?e._events[c].fn?e._events[c]=[e._events[c],s]:e._events[c].push(s):(e._events[c]=s,e._eventsCount++),e}function c(e,t){0==--e._eventsCount?e._events=new i:delete e._events[t]}function u(){this._events=new i,this._eventsCount=0}Object.create&&(i.prototype=Object.create(null),new i().__proto__||(o=!1)),u.prototype.eventNames=function(){var e,t,n=[];if(0===this._eventsCount)return n;for(t in e=this._events)r.call(e,t)&&n.push(o?t.slice(1):t);return Object.getOwnPropertySymbols?n.concat(Object.getOwnPropertySymbols(e)):n},u.prototype.listeners=function(e){var t=o?o+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,a=new Array(i);r<i;r++)a[r]=n[r].fn;return a},u.prototype.listenerCount=function(e){var t=o?o+e:e,n=this._events[t];return n?n.fn?1:n.length:0},u.prototype.emit=function(e,t,n,r,i,a){var s=o?o+e:e;if(!this._events[s])return!1;var c,u,d=this._events[s],l=arguments.length;if(d.fn){switch(d.once&&this.removeListener(e,d.fn,void 0,!0),l){case 1:return d.fn.call(d.context),!0;case 2:return d.fn.call(d.context,t),!0;case 3:return d.fn.call(d.context,t,n),!0;case 4:return d.fn.call(d.context,t,n,r),!0;case 5:return d.fn.call(d.context,t,n,r,i),!0;case 6:return d.fn.call(d.context,t,n,r,i,a),!0;}for(u=1,c=new Array(l-1);u<l;u++)c[u-1]=arguments[u];d.fn.apply(d.context,c)}else{var p,h=d.length;for(u=0;u<h;u++)switch(d[u].once&&this.removeListener(e,d[u].fn,void 0,!0),l){case 1:d[u].fn.call(d[u].context);break;case 2:d[u].fn.call(d[u].context,t);break;case 3:d[u].fn.call(d[u].context,t,n);break;case 4:d[u].fn.call(d[u].context,t,n,r);break;default:if(!c)for(p=1,c=new Array(l-1);p<l;p++)c[p-1]=arguments[p];d[u].fn.apply(d[u].context,c);}}return!0},u.prototype.on=function(e,t,n){return s(this,e,t,n,!1)},u.prototype.once=function(e,t,n){return s(this,e,t,n,!0)},u.prototype.removeListener=function(e,t,n,r){var i=o?o+e:e;if(!this._events[i])return this;if(!t)return c(this,i),this;var a=this._events[i];if(a.fn)a.fn!==t||r&&!a.once||n&&a.context!==n||c(this,i);else{for(var s=0,u=[],d=a.length;s<d;s++)(a[s].fn!==t||r&&!a[s].once||n&&a[s].context!==n)&&u.push(a[s]);u.length?this._events[i]=1===u.length?u[0]:u:c(this,i)}return this},u.prototype.removeAllListeners=function(e){var t;return e?(t=o?o+e:e,this._events[t]&&c(this,t)):(this._events=new i,this._eventsCount=0),this},u.prototype.off=u.prototype.removeListener,u.prototype.addListener=u.prototype.on,u.prefixed=o,u.EventEmitter=u,e.exports=u},rekS:function(e,t,n){var r,o=n("Fcif"),i=(n("xers"),n("5Xe+"),n("GFyo"),n("Sipi"),n("KEq0"),n("jmjq"),n("+66q")),a=(n("tS13"),n("2xJD"),n("w2Y9")),s=n.n(a);!function(e){e.FreightInsurance="freightInsurance",e.FreightInsurancePro="freightInsurancePro",e.SupportQuickRefund="supportQuickRefund",e.IsExpiredAutoRefund="isExpiredAutoRefund",e.SupportUnconditionalReturn="supportUnconditionalReturn",e.SupportBarter="supportBarter",e.SupplierDirect="supplierDirect",e.HaitaoTaxContains="haitaoTaxContains",e.PhysicalStore="physicalStore",e.CashOnDelivery="cashOnDelivery",e.HaitaoTaxExtraPays="haitaoTaxExtraPays",e.TaxFreeExpress="taxFreeExpress",e.OverseaDirectMail="overseaDirectMail",e.UnsupportRefund="unsupportRefund",e.UnsupportRefundNoReason="unsupportRefundNoReason",e.SupportExpress="supportExpress",e.SupportSelfFetch="supportSelfFetch",e.SupportLocalDelivery="supportLocalDelivery",e.IsSecuredTransactions="isSecuredTransactions",e.IsSecuredTransactionsKuaishou="isSecuredTransactionsKuaishou",e.AfterSalesFromShop="afterSalesFromShop",e.PayShopDirectly="payShopDirectly"}(r||(r={}));r.FreightInsurance,r.FreightInsurancePro,r.SupportQuickRefund,r.IsExpiredAutoRefund,r.SupportBarter,r.SupportUnconditionalReturn,r.SupplierDirect,r.HaitaoTaxContains,r.PhysicalStore,r.CashOnDelivery,r.HaitaoTaxExtraPays,r.TaxFreeExpress,r.OverseaDirectMail,r.UnsupportRefund,r.UnsupportRefundNoReason,r.SupportExpress,r.SupportSelfFetch,r.SupportLocalDelivery,r.IsSecuredTransactions,r.IsSecuredTransactionsKuaishou,r.AfterSalesFromShop,r.PayShopDirectly;n("NHEX"),n("YehF");var c=n("ONqW");n("gBZH"),n("lCVF"),n("+I+c"),n("Nvad"),n("Y+cZ"),n("d/TA");n("sIkL"),n("AGZf");var u=n("YeA1");var d=n("9ZMt"),l=n("sXPE");l.h.LIMIT_BUY_GUIDE;n("4ofq"),Object(o.a)({},i.m,{deposit:"预售价",[i.a.COUPON]:"券后价"});var p=n("MLLI"),{platform:h}=Object(p.b)()},sDGD:function(e,t){},wj1F:function(e,t,n){n.d(t,"o",function(){return f}),n.d(t,"e",function(){return m}),n.d(t,"m",function(){return y}),n.d(t,"j",function(){return b}),n.d(t,"n",function(){return g}),n.d(t,"l",function(){return O}),n.d(t,"b",function(){return E}),n.d(t,"i",function(){return S}),n.d(t,"c",function(){return T}),n.d(t,"t",function(){return I}),n.d(t,"d",function(){return k}),n.d(t,"u",function(){return _}),n.d(t,"g",function(){return C}),n.d(t,"h",function(){return w}),n.d(t,"k",function(){return P}),n.d(t,"a",function(){return N}),n.d(t,"f",function(){return j}),n.d(t,"p",function(){return A}),n.d(t,"s",function(){return D}),n.d(t,"q",function(){return R}),n.d(t,"r",function(){return L});var r=n("Fcif"),o=n("+I+c"),i=n("ONqW"),a=["params"],s=null,c=null,u={goods_id:0,goods_name:""},d={user_id:""},l=()=>{var e,t,n;return null==(e=s.data.goods)||null==(t=e.list)||null==(n=t[0])?void 0:n.skuId},p=()=>{var e;return null==(e=s.data.orderCreatedData)?void 0:e.orderNo},h=e=>{Object(i.a)().log(e)},f=(e,t)=>{s=e,c=t.loggerParams;var{goodsBaseInfo:n,userInfo:r}=s.data;u.goods_id=(null==n?void 0:n.id)||0,u.goods_name=(null==n?void 0:n.title)||"",d.user_id=(null==r?void 0:r.userId)||""},v=(e,t)=>{var{params:n}=e,i=Object(o.a)(e,a);return Object(r.a)({},i,{params:Object(r.a)({},n,t)})},m=()=>h(c.addressList),y=()=>h(c.creatAddress),b=()=>h(c.contactsList),g=()=>h(c.creatCantacts),O=()=>h(c.couponsView),E=()=>h(c.activityView),S=()=>h(c.changePayment),T=()=>h(c.addAddress),I=()=>h(c.writeAddress),k=()=>h(c.addNewContacts),_=()=>h(c.writeContacts),C=()=>h(c.changeAddress),w=()=>h(c.changeContacts),P=()=>h(c.couponsClick),N=()=>h(c.activityClick),j=()=>h(c.buyerNote),A=()=>h(c.note),D=()=>{h(v(c.paySuccess,Object(r.a)({},d,u,{order_no:p(),sku_id:l()})))},R=()=>{var e,t;h(v(c.orderCreate,Object(r.a)({},d,u,{orders_combine_id:p(),order_no:p(),prepay_id:null==(e=s.data.orderCreatedData)||null==(t=e.prePaymentPreparation)?void 0:t.prepayId,sku_id:l()})))},L=()=>{h(v(c.payClick,Object(r.a)({},u,{abTraceId:s.data.skuDirectOrderAbTraceId})))}},xtt0:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=l(n("jmjq")),o=l(n("Moet")),i=l(n("WoId")),a=l(n("fdBb")),s=l(n("kROM")),c=l(n("hEKJ")),u=l(n("uzJ0")),d=l(n("xxfu"));function l(e){return e&&e.__esModule?e:{default:e}}var p={format:r.default,formatLargeNumber:o.default,add:i.default,minus:a.default,multiply:s.default,toCent:c.default,tozhCN:d.default,toYuan:u.default};t.default=p,e.exports=t.default},xxfu:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=function(e){if("number"==typeof e&&(e=String(e)),!/^(0|[1-9]\d*)(\.\d+)?$/.test(e))throw new Error("非法数据: ".concat(JSON.stringify(e)));var t="京亿万仟佰拾兆万仟佰拾亿仟佰拾万仟佰拾元角分",n="",r=(e+="00").indexOf(".");r>=0&&(e=e.substring(0,r)+e.substr(r+1,2)),t=t.substr(t.length-e.length);for(var o=0,i=e.length;o<i;o++)n+="零壹贰叁肆伍陆柒捌玖".charAt(Number(e.charAt(o)))+t.charAt(o);return n.replace(/零(仟|佰|拾|角)/g,"零").replace(/(零)+/g,"零").replace(/零(兆|万|亿|元)/g,"$1").replace(/(兆|亿)万/g,"$1").replace(/(京|兆)亿/g,"$1").replace(/(京)兆/g,"$1").replace(/(京|兆|亿|仟|佰|拾)(万?)(.)仟/g,"$1$2零$3仟").replace(/^元零?|零分/g,"").replace(/(元|角)$/g,"$1整")};t.default=r,e.exports=t.default},xyqL:function(e,t,n){n.d(t,"a",function(){return o});var r=n("Fcif");function o(){var e=[];return e.push(Object(r.a)({payChannel:"WX_APPLET",payChannelName:"微信支付"},{available:!0})),e}},"y+Xi":function(e,t){},z0eK:function(e,t,n){n.d(t,"a",function(){return r});var r={GROWTH:1,CONSUME:2,STORE:3}},zdpX:function(e,t,n){n.d(t,"b",function(){return o}),n.d(t,"a",function(){return i});var r=n("US/N");function o(e){return Object(r.default)({method:"GET",path:"/wscuser/member/fast-join-info",data:e})}function i(e){return Object(r.default)({method:"POST",path:"/wscuser/member/fast-join",data:e})}},"zf/e":function(e,t,n){n.d(t,"a",function(){return o});var r=n("US/N");function o(e){return Object(r.requestV2)({path:"/wscgoods/detail-api/weixin-temp-qr.json",data:e,method:"POST"})}}}; 
 			}); 
		__wxRoute = 'packages/goods-minor/@y-open/vt/dist/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y-open/vt/dist/empty/index.js';	define("packages/goods-minor/@y-open/vt/dist/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kqnf",Object.assign({},require("~/v.js").modules,{kqnf:function(e,t,r){r.r(t);var i=r("McrV"),a=["error","search","default","network"],n={name:"t-empty",mixins:[Object(i.a)({externalClasses:["custom-class"]})],props:{description:String,image:{type:String,default:"default"}},computed:{imageUrl(){return-1!==a.indexOf(this.image)?"https://img01.yzcdn.cn/vant/empty-image-"+this.image+".png":this.image}},ud:!0},s=r("9ZMt");t.default=s.default.component(n)}})); 
 			}); 	require("packages/goods-minor/@y-open/vt/dist/empty/index.js");
 		__wxRoute = 'packages/goods-minor/@y-open/vt/dist/number-keyboard/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y-open/vt/dist/number-keyboard/index.js';	define("packages/goods-minor/@y-open/vt/dist/number-keyboard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kOGz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{kOGz:function(e,t,r){r.r(t);var o=r("kZMD"),l=r("kc0U"),s=Object(l.a)("t-number-keyboard"),n={name:"t-number-keyboard",mixins:[o.a],props:{show:Boolean,title:String,zIndex:{type:[Number,String],default:100},teleport:[String,Object],randomKeyOrder:Boolean,closeButtonText:String,deleteButtonText:null,closeButtonLoading:Boolean,overlay:{type:Boolean,default:!0},theme:{type:String,default:"default"},value:{type:String,default:""},closeButtonStyle:{type:String,default:""},extraKey:{type:[String,Array],default:""},maxlength:{type:[Number,String],default:Number.MAX_VALUE},transition:{type:Boolean,default:!0},showDeleteKey:{type:Boolean,default:!0},safeAreaInsetBottom:{type:Boolean,default:!0},blurOnClose:{type:Boolean,default:!0}},computed:{classes(){return{key:s("key",{wider:this.wider})}},showClose(){return this.closeButtonText&&"default"===this.theme},keys(){var e,t,{randomKeyOrder:r,extraKey:o,showDeleteKey:l,deleteButtonText:s,theme:n}=this,a=()=>{for(var e=[],t=1;t<=9;t++)e.push({text:t});return r&&e.sort(()=>Math.random()>.5?1:-1),e};return"custom"===n?(e=a(),1===(t=Array.isArray(o)?o:[o]).length?e.push({text:0,wider:!0},{text:t[0],type:"extra"}):2===t.length&&e.push({text:t[0],type:"extra"},{text:0},{text:t[1],type:"extra"}),e):[...a(),{text:o,type:"extra"},{text:0},{text:l?s:"",type:l?"delete":""}]}},watch:{show(e){this.transition||this.$emit(e?"show":"hide")}},methods:{onBlur(){this.show&&this.$emit("blur")},onClose(){this.$emit("close"),this.blurOnClose&&this.onBlur()},onPress(e){var{text:t,type:r}=e;if(""!==t){var{value:o}=this;"delete"===r?(this.$emit("delete"),this.$emit("change",o.slice(0,o.length-1))):"close"===r?this.onClose():o.length<this.maxlength&&(this.$emit("input",t),this.$emit("change",o+t))}else"extra"===r&&this.onBlur()}},ud:!0},a=r("9ZMt");t.default=a.default.component(n)}})); 
 			}); 	require("packages/goods-minor/@y-open/vt/dist/number-keyboard/index.js");
 		__wxRoute = 'packages/goods-minor/@y-open/vt/dist/number-keyboard/key';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y-open/vt/dist/number-keyboard/key.js';	define("packages/goods-minor/@y-open/vt/dist/number-keyboard/key.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("M5Hh",Object.assign({},require("~/v.js").modules,{M5Hh:function(e,t,r){r.r(t);var s=r("kc0U"),i=Object(s.a)("t-key"),l={props:{type:String,text:null,color:String,wider:Boolean,large:Boolean,loading:Boolean,customStyle:String},computed:{classes(){return{key:i([this.color,{large:this.large,active:this.value,delete:"delete"===this.type}])}}},methods:{onClick(){this.$emit("press",{text:this.text,type:this.type})}},ud:!0},o=r("9ZMt");t.default=o.default.component(l)}})); 
 			}); 	require("packages/goods-minor/@y-open/vt/dist/number-keyboard/key.js");
 		__wxRoute = 'packages/goods-minor/@y-open/vt/dist/tree-select/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y-open/vt/dist/tree-select/index.js';	define("packages/goods-minor/@y-open/vt/dist/tree-select/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hH9c",Object.assign({},require("~/v.js").modules,{hH9c:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("AOj2"),c=i("McrV"),d={name:"t-tree-select",options:{multipleSlots:!0},mixins:[Object(c.a)({externalClasses:["main-item-class","content-item-class","main-active-class","content-active-class","main-disabled-class","content-disabled-class"]})],props:{items:Array,activeId:[Number,Array],mainActiveIndex:{type:Number,default:0},height:{type:[Number,String],default:300},max:{type:Number,default:1/0},selectedIcon:{type:String,default:"success"}},data:()=>({subItems:[]}),computed:{styles(){return{root:"height: "+Object(a.b)(this.height),mainActive:"t-tree-select__nitem--active "+this.mainActiveClass,mainDisabled:"t-tree-select__nitem--disabled "+this.mainDisabledClass,contentActive:"t-tree-select__item--active "+this.contentActiveClass,contentDisabled:"t-tree-select__item--disabled "+this.contentDisabledClass}},isMulti(){return Array.isArray(this.activeId)}},watch:{items(){this.updateSubItems()},mainActiveIndex(){this.updateSubItems()},activeId(){this.updateSubItems()}},created(){this.updateSubItems()},methods:{onSelectItem(t){if(!t.disabled)if(this.isMulti){var e=this.activeId.length>=this.max,i=this.activeId.indexOf(t.id)>-1;e&&!i||this.$emit("click-item",t)}else this.$emit("click-item",t)},onClickNav(t){this.items[t].disabled||this.$emit("click-nav",{index:t})},updateSubItems(){var{items:t,mainActiveIndex:e}=this,{children:i=[]}=t[e]||{},a=i.map(t=>Object(s.a)({},t,{active:this.isMulti?this.activeId.indexOf(t.id)>-1:this.activeId===t.id}));this.subItems=a}},ud:!0},n=i("9ZMt");e.default=n.default.component(d)}})); 
 			}); 	require("packages/goods-minor/@y-open/vt/dist/tree-select/index.js");
 		__wxRoute = 'packages/goods-minor/@y-open/vt/dist/uploader/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y-open/vt/dist/uploader/index.js';	define("packages/goods-minor/@y-open/vt/dist/uploader/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("iicc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{iicc:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("AGZf"),r=i("pOq+"),l=i("3luu"),u=i("882d");function o(e){if(Object(l.f)(e))return null!=e.isImage?e.isImage:e.type?"image"===e.type:!!Object(l.h)(e.url)&&Object(l.d)(e.url)}var n=i("AOj2"),c=i("McrV"),h={name:"t-upload",mixins:[Object(c.a)({externalClasses:["custom-class","slot-class"]})],props:{disabled:Boolean,multiple:Boolean,uploadText:String,useBeforeRead:Boolean,afterRead:Function,beforeRead:Function,previewSize:{type:[Number,String],default:80},name:{type:[Number,String],default:""},accept:{type:String,default:"image"},sourceType:{type:Array,default:()=>["camera","album"]},sizeType:{type:Array,default:()=>["original","compressed"]},fileList:{type:Array,default:()=>[]},maxSize:{type:Number,default:Number.MAX_VALUE},maxCount:{type:Number,default:9},deletable:{type:Boolean,default:!0},showUpload:{type:Boolean,default:!0},previewImage:{type:Boolean,default:!0},previewFullImage:{type:Boolean,default:!0},imageFit:{type:String,default:"aspectFill"},uploadIcon:{type:String,default:"photograph"}},data:()=>({lists:[],isInCount:!0}),computed:{previewStyle(){return Object(r.a)({width:Object(n.b)(this.previewSize),height:Object(n.b)(this.previewSize)})}},watch:{fileList(){this.formatFileList()}},mounted(){this.formatFileList()},methods:{formateFileItem(e){var t=Object(l.b)(e.previewSize)?e.previewSize:this.previewSize;return Object(a.a)({},e,{style:Object(r.a)({width:Object(n.b)(t),height:Object(n.b)(t)}),isImage:o(e),deletable:!Object(l.a)(e.deletable)||e.deletable})},formatFileList(){var{fileList:e=[]}=this,t=e.map(e=>this.formateFileItem(e));this.lists=[...t],this.isInCount=this.lists.length<this.maxCount},getDetail(e){return{name:this.name,index:null==e?this.fileList.length:e}},startUpload(){var{maxCount:e,multiple:t,lists:i,disabled:a,accept:s,sourceType:r,sizeType:l}=this;a||function(e){var{accept:t,multiple:i,sourceType:a,sizeType:s,maxCount:r}=e;return new Promise((e,l)=>{switch(t){case"image":Object(u.b)({count:i?Math.min(r,9):1,sourceType:a,sizeType:s}).then(t=>{e(function(e){var{tempFilePaths:t,tempFiles:i}=e;if(i){for(var a=[],s=0;s<i.length;s++){var r=i[s];a.push({type:"image",url:r.path,thumb:r.path,size:r.size})}return a}return t.map(e=>({type:"image",url:e,thumb:e}))}(t))}).catch(e=>{l(e)});}})}({accept:s,multiple:t,sourceType:r,sizeType:l,maxCount:e-i.length}).then(e=>{this.onBeforeRead(t?e:e[0])}).catch(e=>{this.$emit("error",e)})},onBeforeRead(e){var{beforeRead:t,useBeforeRead:i}=this,s=!0;"function"==typeof t&&(s=this.beforeRead(e,this.getDetail())),i&&(s=new Promise((t,i)=>{this.$emit("before-read",Object(a.a)({file:e},this.getDetail(),{callback:e=>{e?t():i()}}))})),s&&(Object(l.g)(s)?s.then(t=>this.onAfterRead(t||e)):this.onAfterRead(e))},processFileList(e){var{quelifiedFiles:t,unquelifiedFiles:i}=e;i.length&&this.$emit("oversize",Object(a.a)({file:i},this.getDetail())),t.length&&this.emitAfterRead(t)},checkIsOversize(e){var t=[],i=[];e.forEach(e=>{e.size>this.maxSize?t.push(e):i.push(e)}),this.processFileList({quelifiedFiles:i,unquelifiedFiles:t})},onAfterRead(e){Array.isArray(e)?this.checkIsOversize(e):e.size>this.maxSize?this.$emit("oversize",Object(a.a)({file:e},this.getDetail())):this.emitAfterRead(e)},emitAfterRead(e){"function"==typeof this.afterRead&&this.afterRead(e,this.getDetail()),this.$emit("after-read",Object(a.a)({file:e},this.getDetail()))},deleteItem(e){this.$emit("delete",Object(a.a)({},this.getDetail(e),{file:this.fileList[e]}))},onPreviewImage(e){if(this.previewFullImage){var{lists:t=[]}=this,i=t.filter(e=>o(e)).map(e=>e.url);Object(u.d)({urls:i,current:e,fail(){s.a.fail("预览图片失败")}})}},onClickPreview(e){var t=this.lists[e];this.$emit("click-preview",Object(a.a)({},t,this.getDetail(e)))}},ud:!0},p=i("9ZMt");t.default=p.default.component(h)}})); 
 			}); 	require("packages/goods-minor/@y-open/vt/dist/uploader/index.js");
 		__wxRoute = 'packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.js';	define("packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b8KI",Object.assign({},require("~/v.js").modules,{b8KI:function(t,e,i){i.r(e);var h={props:{show:Boolean,height:String,overlay:{type:Boolean,default:!0},themeColor:String,phone:{type:String,default:""}},data:()=>({timeout:0,captcha:"",timer:0}),computed:{maskedPhone(){var{phone:t}=this;return"string"==typeof t&&11===t.length?t.replace(/^\d{7}/g,"*******"):t},actionText(){return this.timeout?this.timeout+"s后重试":"重新获取"}},methods:{countDown(){clearTimeout(this.timer),this.timeout=61;var t=()=>{this.timeout&&(this.timeout--,this.timer=setTimeout(t,1e3))};t()},onInput(t){if(6!==this.captcha.length){var e=""+this.captcha+t;this.captcha=e}},onDelete(){if(this.captcha.length){var t=this.captcha.slice(0,-1);this.captcha=t}},refetch(){this.countDown(),this.$emit("refetch")},init(){this.captcha="",this.countDown()},onClose(){this.$emit("close")}},ud:!0},o=i("9ZMt");e.default=o.default.component(h)}})); 
 			}); 	require("packages/goods-minor/@y/cashier-tee-components/dist/captcha-pad.js");
 		__wxRoute = 'packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.js';	define("packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IgBD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IgBD:function(e,t,r){r.r(t);var i=r("AGZf"),a=r("c4zd"),s=r("BANk");var n={props:{show:Boolean,origin:String,themeColor:String},data:()=>({remark:"",fileList:[]}),computed:{confirmButtonDisabled(){var{fileList:e,remark:t}=this;return 0===e.length&&!t}},methods:{confirm(){var{fileList:e,remark:t}=this;this.$emit("confirm",{voucherUrl:0!==e.length&&e[0].url||"",voucherDesc:t})},onClose(){this.fileList=[],this.remark="",this.$emit("close")},deleteImg(e){this.fileList.splice(e.index,1)},onAfterRead(e){var t,r,n,{file:l}=e;if(l&&l.url){i.a.loading({duration:0,message:"上传中...",forbidClick:!0});var o={UPLOADER:"uploading",FAILED:"failed",DONE:"done"};l.status=o.UPLOADER,l.message="上传中...",(t=l.url,r="image",n=this.origin,void 0===n&&(n="cashier"),Object(a.b)({origin:n,path:"assets/api/material/token"}).then(function(e){return new Promise(function(i,a){Object(s.a)({url:"https://up.yzcdn.cn",filePath:t,fileType:r,fileName:"file",formData:{token:e},header:{"content-type":"multipart/form-data"},success:function(e){try{var t=JSON.parse(e.data);0==+t.code?i(t.data):a(new Error(t.msg))}catch(e){a(e)}},fail:function(){a(new Error("上传失败"))}})})})).then(e=>{i.a.clear();var t=e.attachment_full_url;if(!t)throw new Error("上传失败，缺少资源标识符");l.status=o.DONE,l.url=t,this.fileList=[...this.fileList,{url:t}]}).catch(e=>{var t=e&&(e.message||e.msg||e)||"图片上传失败";i.a.fail(t),l.status=o.FAILED,l.message=t})}else i.a.fail("图片选择失败，请重新选择")},onRemarkInput(e){var{detail:{value:t}}=e;this.remark=t.trim()}},ud:!0},l=r("9ZMt");t.default=l.default.component(n)}})); 
 			}); 	require("packages/goods-minor/@y/cashier-tee-components/dist/offline-pay-form.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Xn35",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EPqi:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.formatProtocolCode=void 0;var r=e("bb6g");t.formatProtocolCode=function(o){return o?r.__spreadArrays(o).sort().join(","):""}},M2Zp:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.protocolSign=void 0;var r=e("e29G"),n=e("VgDE");t.protocolSign=function(o){return 0===o.length?Promise.resolve():r.signProtocolBatch(o).then(function(){n.clearProtocolCache()})}},VgDE:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.clearProtocolCache=t.updateProtocolCache=t.getProtocolStatus=t.getProtocolData=void 0;var r=e("bb6g"),n=e("e29G"),c=e("hFzu"),a=r.__importDefault(e("k2BQ")),i=e("EPqi");t.getProtocolData=function(o,t){void 0===o&&(o=[]);var e=(t||{}).ignoreCache,r=a.default.get(c.PROTOCOL_WHOLE_DATA)||{},u=i.formatProtocolCode(o),l=r[u];if(!e&&l&&l.data&&i.formatProtocolCode(l.data.protocolCode)===i.formatProtocolCode(o))return Promise.resolve(l.data);if(l&&l.fetchPromise)return l.fetchPromise;var s=function(o,t){var e;a.default.setObj(c.PROTOCOL_WHOLE_DATA,((e={})[u]={fetchPromise:t,data:o},e))},d=new Promise(function(t){n.getWholeProtocolData(o).then(function(o){var e={protocolStatus:o.protocolStatus,protocolCode:o.protocolCode,protocolData:o.protocolData,protocolSignContent:o.protocolSignContent||"允许我们在必要场景下，合理使用你的个人信息，并充分保障你的合法权利。请你在使用前仔细查阅以下协议条款，点击\"允许\"即表示你已阅读并同意对应的协议内容。"};s(e),t(e)}).catch(function(o){s(null),t({protocolStatus:!1,protocolCode:[],protocolData:[],protocolSignContent:"允许我们在必要场景下，合理使用你的个人信息，并充分保障你的合法权利。请你在使用前仔细查阅以下协议条款，点击\"允许\"即表示你已阅读并同意对应的协议内容。"})})});return s(null,d),d},t.getProtocolStatus=function(o){return void 0===o&&(o=[]),t.getProtocolData(o).then(function(o){return o.protocolStatus})},t.updateProtocolCache=function(o,t){var e,r=i.formatProtocolCode(o);a.default.setObj(c.PROTOCOL_WHOLE_DATA,((e={})[r]={data:t},e))},t.clearProtocolCache=function(){a.default.set(c.PROTOCOL_WHOLE_DATA,null)}},Xn35:function(o,t,e){e.r(t);var r=e("VbWc"),n=e("2bgu"),c={props:{},data:()=>({showAgreement:!1,checked:!1,protocol:{}}),created(){Object(r.a)(["SHOP_MEMBER_AGREEMENT"]).then(o=>{var{protocolData:t=[]}=o||{};if(Array.isArray(t)&&t.length){var[e]=t;this.protocol=e,this.showAgreement=!0}})},methods:{onChange(){this.checked=!this.checked},openProtocol(){Object(n.b)({url:"/pages/common/webview-page/index?src="+encodeURIComponent(this.protocol.url),type:"navigateTo",web:{type:"safeLink",safeLink:{url:this.protocol.url}}})},getAgreeStatus(){return{showAgreement:this.showAgreement,checked:this.checked,id:this.protocol.agreementTplId}}},ud:!0},a=e("9ZMt");t.default=a.default.component(c)},e29G:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.getWholeProtocolData=t.signProtocolBatch=void 0;var r=e("uaCs"),n=e("EPqi");t.signProtocolBatch=function(o){return o.length?r.request({url:"/passport/api/protocol/batchSign.json",method:"POST",data:{ids:o}}):Promise.resolve()},t.getWholeProtocolData=function(o){void 0===o&&(o=[]);var t=n.formatProtocolCode(o);return r.request({url:"/passport/protocol/data.json",method:"GET",data:{protocolCode:t}})}},hFzu:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.PROTOCOL_WHOLE_DATA=t.SHOP_USER_PRIVACY=void 0,t.SHOP_USER_PRIVACY="SHOP_USER_PRIVACY",t.PROTOCOL_WHOLE_DATA="PROTOCOL_WHOLE_DATA"},k2BQ:function(o,t,e){var r;Object.defineProperty(t,"__esModule",{value:!0});var n=e("bb6g"),c="__PASSPORT_PROTOCOL_";t.default={global:(r={},r[c]={},r),set:function(o,t){this.global[c][o]=t},get:function(o,t){return this.global[c][o]||t},setObj:function(o,t){var e=this.get(o);this.set(o,n.__assign(n.__assign({},null!=e?e:{}),t))}}},k83t:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.isYZ=void 0,t.isYZ=function(){return /\.youzan\.com$/.test(window.location.host)}},uaCs:function(o,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.request=void 0;var r=e("bb6g"),n=r.__importDefault(e("US/N"));e("k83t");t.request=function(o){var t=o.url,e=r.__rest(o,["url"]);return n.default(r.__assign({path:t,withCredentials:!0,origin:"uic"},e))}}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/components/header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/components/header/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/components/header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gJ7D",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{gJ7D:function(e,r,t){t.r(r);var a=t("HCk1"),s={props:{shopInfo:{type:Object},fastJoinHeaderInfo:{type:Object}},data:()=>({FastJoinHeadTypeEnum:a.a}),ud:!0},o=t("9ZMt");r.default=o.default.component(s)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/components/header/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/components/info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/components/info/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/components/info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("74xX",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{"74xX":function(t,e,r){r.r(e);var i=r("MTtC"),s=function(t){void 0===t&&(t={});var e=t.customerAttributes||[];return Array.isArray(e)?e.map(t=>t.dataType===i.b.GENDER&&t.value===i.e.UNKNOWN?(delete t.value,t):t).filter(t=>t.isRequired):[]},u={props:{attributeInfo:{type:Object}},data:()=>({DATA_ATTRIBUTE_DATA_TYEP:i.b,DATA_ATTRIBUTE_ID_TYEP:i.c,customerAttributesView:[],scrollLock:!1}),logicData:()=>({customerAttributes:[]}),watch:{attributeInfo:{immediate:!0,handler(t){if(t){var e=s(t);this.customerAttributesView=e,this.customerAttributes=e}}}},created(){var t=s(this.attributeInfo);this.customerAttributesView=t,this.customerAttributes=t},methods:{handleChangeCustomerAttribute(t){var{id:e,value:r}=t,i=this.customerAttributes.findIndex(t=>t.attributeId===e);this.customerAttributes[i].value=(" "+r).slice(1),this.customerAttributes[i].isChange=!0},getCustomerAttributes(){return this.customerAttributes},withSwitchOtherPopup(t){setTimeout(()=>{this.scrollLock=t},t?0:300)}},ud:!0},a=r("9ZMt");e.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/components/info/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/components/submit/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("V7BR",Object.assign({},require("~/v.js").modules,{V7BR:function(e,t,r){r.r(t);var u={methods:{handleSubmit(){this.$emit("onSubmit")}},ud:!0},i=r("9ZMt");t.default=i.default.component(u)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/components/submit/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ax90",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{ax90:function(t,e,a){a.r(e);var i=a("okrm"),r={name:"AttributeAvatar",props:{item:{type:Object}},data:()=>({fileList:[],image:"https://b.yzcdn.cn/showcase/membercenter/2018/08/06/default_avatar@2x.png"}),created(){this.item.value&&(this.image=this.item.value)},methods:{afterRead(t){Object(i.a)(t.file.url).then(t=>{this.image=t.data.attachment_url,this.$emit("onChange",{id:this.item.attributeId,value:t.data.attachment_url})})}},ud:!0},s=a("9ZMt");e.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/avatar/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TzrW",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{TzrW:function(e,t,a){a.r(t);var i=a("h1zt"),h=a("MTtC"),s={name:"AttributeDate",props:{item:{type:Object}},data:()=>({showValue:"",showCalendar:!1,currentDate:new Date().getTime(),formatter:(e,t)=>"year"===e?t+"年":"month"===e?t+"月":t,maxDate:"",minDate:new Date(1900,0,1).getTime()}),created(){this.item.value&&(this.showValue=this.item.value,this.currentDate=new Date(this.item.value).getTime()),this.item.attributeType===h.a.STANDARD?this.maxDate=new Date().getTime():this.maxDate=new Date().getTime()+3471552e5},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{handleSelectDate(){!1!==this.item.isEditable&&(this.showCalendar=!0,this.$emit("withSwitchOtherPopup",!0))},onInput(e){this.currentDate=e},handleConfirm(e){var t=Object(i.a)(new Date(e));this.$emit("onChange",{id:this.item.attributeId,value:t}),this.showValue=t,this.handleClose()},handleClose(){this.showCalendar=!1,this.$emit("withSwitchOtherPopup",!1)}},ud:!0},r=a("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/date/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2Rry",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{"2Rry":function(e,t,i){i.r(t);var s=i("MTtC"),h={name:"AttributeGender",props:{item:{type:Object}},data:()=>({showValue:"",show:!1,actions:[{name:"男",type:s.e.MALE},{name:"女",type:s.e.FEMALE}]}),created(){this.item.value&&(this.showValue=s.d[this.item.value]||"")},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{handleSelectGender(){this.show=!0,this.$emit("withSwitchOtherPopup",!0)},onClose(){this.show=!1,this.$emit("withSwitchOtherPopup",!1)},onSelect(e){this.showValue=s.d[e.type]||"",this.$emit("onChange",{id:this.item.attributeId,value:e.type}),this.onClose()}},ud:!0},a=i("9ZMt");t.default=a.default.component(h)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/gender/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1nQh",Object.assign({},require("~/v.js").modules,{"1nQh":function(e,t,i){i.r(t);var a={props:{inputType:{type:String},label:{type:String},item:{type:Object}},data:()=>({value:""}),created(){this.value=this.item.value},computed:{fieldPlaceHolder(){return"请输入"+this.item.name}},methods:{onChange(e){this.value=e.value,"number"!==this.inputType?this.$emit("onChange",{id:this.item.attributeId,value:e.value}):this.$emit("onChange",{id:this.item.attributeId,value:Number(e.value)})}},ud:!0},u=i("9ZMt");t.default=u.default.component(a)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/input/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0W/n",Object.assign({},require("~/v.js").modules,{"0W/n":function(e,t,i){i.r(t);var r={props:{item:{type:Object}},data:()=>({mobile:""}),created(){this.item.value&&(this.mobile=this.item.value)},ud:!0},a=i("9ZMt");t.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/mobile/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MYvd",Object.assign({},require("~/v.js").modules,{MYvd:function(e,t,s){s.r(t);var i={name:"AttributeMultipleSelect",props:{item:{type:Object}},data:()=>({showValue:"",sysValues:[],currentValue:[],show:!1}),created(){this.init()},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{init(){if(this.item.value){var e=this.item.value.split("、").filter(e=>!!e).map(e=>Number(e));this.showValue=e.map(e=>this.item.sysValues.find(t=>t.id===e).value).join("、"),this.currentValue=e}else this.currentValue=[],this.showValue="";this.sysValues=this.item.sysValues.map(e=>(e.select=this.currentValue.includes(Number(e.id))?"1":"0",e))},handleSelect(){this.init(),this.show=!0,this.$emit("withSwitchOtherPopup",!0)},handleClick(e){this.currentValue.includes(e)?this.currentValue=this.currentValue.filter(t=>t!==e):this.currentValue.push(e);var t=this.sysValues.findIndex(t=>t.id===e),s="1"===this.sysValues[t].select?"0":"1";this.sysValues[t].select=(" "+s).slice(1),this.sysValues=this.sysValues.filter(e=>e.select)},handleSubmit(){this.showValue=this.currentValue.map(e=>this.item.sysValues.find(t=>t.id===e).value).join("、"),this.$emit("onChange",{id:this.item.attributeId,value:this.currentValue.join("、")}),this.onClose()},onClose(){this.show=!1,this.$emit("withSwitchOtherPopup",!1)}},ud:!0},u=s("9ZMt");t.default=u.default.component(i)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/multiple-select/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qNB7",Object.assign({},require("~/v.js").modules,{qNB7:function(e,t,i){i.r(t);var a=i("US/N"),s={name:"AttributeRegion",props:{item:{type:Object}},data:()=>({showRegionSelector:!1,regionInfo:{},showValue:"",areaValue:""}),created(){this.item.value&&(this.areaValue=this.item.value),this.item.extValue&&(this.showValue=this.item.extValue)},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{handleSelectRegion(){Object(a.default)({method:"GET",path:"/wscuser/membercenter/setting/getAllRegion.json"}).then(e=>{this.regionInfo=e||{},this.item.value&&(this.areaValue=this.item.value),this.item.extValue&&(this.showValue=this.item.extValue),this.showRegionSelector=!0,this.$emit("withSwitchOtherPopup",!0)})},handleConfirm(e){this.showValue=e.values.map(e=>e.name).join(" ");var t=e.values[e.values.length-1].code;this.areaValue=t,this.$emit("onChange",{id:this.item.attributeId,value:t}),this.handleClose()},handleClose(){this.showRegionSelector=!1,this.$emit("withSwitchOtherPopup",!1)}},ud:!0},h=i("9ZMt");t.default=h.default.component(s)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("28zJ",Object.assign({},require("~/v.js").modules,{"28zJ":function(e,t,i){i.r(t);var s={name:"AttributeSingleSelect",props:{item:{type:Object}},data:()=>({showValue:"",currentValue:"",show:!1}),created(){this.init()},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{init(){if(this.item.value){var e=this.item.sysValues.find(e=>e.id===Number(this.item.value))||{};this.showValue=e.value||"",this.currentValue=Number(this.item.value)}else this.currentValue="",this.showValue=""},handleSelect(){this.init(),this.show=!0,this.$emit("withSwitchOtherPopup",!0)},handleClick(e){this.currentValue=e},handleSubmit(){var e=this.item.sysValues.find(e=>e.id===this.currentValue)||{};this.showValue=e.value||"",this.$emit("onChange",{id:this.item.attributeId,value:String(this.currentValue)}),this.onClose()},onClose(){this.show=!1,this.$emit("withSwitchOtherPopup",!1)}},ud:!0},h=i("9ZMt");t.default=h.default.component(s)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/single-select/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/fast-join/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/fast-join/index.js';	define("packages/goods-minor/@y/tuc/src/fast-join/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rKV9",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EPqi:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.formatProtocolCode=void 0;var a=o("bb6g");e.formatProtocolCode=function(t){return t?a.__spreadArrays(t).sort().join(","):""}},M2Zp:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.protocolSign=void 0;var a=o("e29G"),s=o("VgDE");e.protocolSign=function(t){return 0===t.length?Promise.resolve():a.signProtocolBatch(t).then(function(){s.clearProtocolCache()})}},VgDE:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.clearProtocolCache=e.updateProtocolCache=e.getProtocolStatus=e.getProtocolData=void 0;var a=o("bb6g"),s=o("e29G"),i=o("hFzu"),r=a.__importDefault(o("k2BQ")),n=o("EPqi");e.getProtocolData=function(t,e){void 0===t&&(t=[]);var o=(e||{}).ignoreCache,a=r.default.get(i.PROTOCOL_WHOLE_DATA)||{},c=n.formatProtocolCode(t),l=a[c];if(!o&&l&&l.data&&n.formatProtocolCode(l.data.protocolCode)===n.formatProtocolCode(t))return Promise.resolve(l.data);if(l&&l.fetchPromise)return l.fetchPromise;var u=function(t,e){var o;r.default.setObj(i.PROTOCOL_WHOLE_DATA,((o={})[c]={fetchPromise:e,data:t},o))},d=new Promise(function(e){s.getWholeProtocolData(t).then(function(t){var o={protocolStatus:t.protocolStatus,protocolCode:t.protocolCode,protocolData:t.protocolData,protocolSignContent:t.protocolSignContent||"允许我们在必要场景下，合理使用你的个人信息，并充分保障你的合法权利。请你在使用前仔细查阅以下协议条款，点击\"允许\"即表示你已阅读并同意对应的协议内容。"};u(o),e(o)}).catch(function(t){u(null),e({protocolStatus:!1,protocolCode:[],protocolData:[],protocolSignContent:"允许我们在必要场景下，合理使用你的个人信息，并充分保障你的合法权利。请你在使用前仔细查阅以下协议条款，点击\"允许\"即表示你已阅读并同意对应的协议内容。"})})});return u(null,d),d},e.getProtocolStatus=function(t){return void 0===t&&(t=[]),e.getProtocolData(t).then(function(t){return t.protocolStatus})},e.updateProtocolCache=function(t,e){var o,a=n.formatProtocolCode(t);r.default.setObj(i.PROTOCOL_WHOLE_DATA,((o={})[a]={data:e},o))},e.clearProtocolCache=function(){r.default.set(i.PROTOCOL_WHOLE_DATA,null)}},e29G:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.getWholeProtocolData=e.signProtocolBatch=void 0;var a=o("uaCs"),s=o("EPqi");e.signProtocolBatch=function(t){return t.length?a.request({url:"/passport/api/protocol/batchSign.json",method:"POST",data:{ids:t}}):Promise.resolve()},e.getWholeProtocolData=function(t){void 0===t&&(t=[]);var e=s.formatProtocolCode(t);return a.request({url:"/passport/protocol/data.json",method:"GET",data:{protocolCode:e}})}},hFzu:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.PROTOCOL_WHOLE_DATA=e.SHOP_USER_PRIVACY=void 0,e.SHOP_USER_PRIVACY="SHOP_USER_PRIVACY",e.PROTOCOL_WHOLE_DATA="PROTOCOL_WHOLE_DATA"},k2BQ:function(t,e,o){var a;Object.defineProperty(e,"__esModule",{value:!0});var s=o("bb6g"),i="__PASSPORT_PROTOCOL_";e.default={global:(a={},a[i]={},a),set:function(t,e){this.global[i][t]=e},get:function(t,e){return this.global[i][t]||e},setObj:function(t,e){var o=this.get(t);this.set(t,s.__assign(s.__assign({},null!=o?o:{}),e))}}},k83t:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.isYZ=void 0,e.isYZ=function(){return /\.youzan\.com$/.test(window.location.host)}},rKV9:function(t,e,o){o.r(e);var a=o("Fcif"),s=o("AGZf"),i=o("2bgu"),r=o("VbWc"),n=o("tuFO"),c=o.n(n),l=o("w2Y9"),u=o.n(l),d=o("zdpX"),h=o("h1PR"),p=o("HCk1"),f=()=>{},b={props:{show:{type:Boolean,default:!1},launchArgs:{type:Object},userInfo:{type:Object}},data:()=>({popupShow:!1,supportFastJoin:!1,shopInfo:{},attributeInfo:{},baseAttributeInfo:{},fastJoinHeaderInfo:{type:p.a.Normal},alias:""}),created(){this.closeCallback=f,this.successCallback=f,this.init()},destroyed(){this.closeCallback=f,this.successCallback=f},watch:{show:{immediate:!0,handler(t){t&&this.launchFastJoin()}},"userInfo.mobile":{immediate:!0,handler(t){t&&this.init()}}},methods:{init(){var{alias:t}=this.launchArgs||{};this.alias=t||"",Object(d.b)(t?{alias:t}:{}).then(t=>{var{supportFastJoin:e,shopInfo:o,brandPagesSetting:a={},attributeInfo:s={}}=t||{supportFastJoin:!1};this.shopInfo=o||{},this.fastJoinHeaderInfo={type:a.headType||p.a.Normal},this.baseAttributeInfo=s,this.supportFastJoin=e,this.$emit("onUpdateShopInfo",o),this.$emit("onUpdateHeadType",a.headType||p.a.Normal)})},launchFastJoin(){var{alias:t,kdtId:e,redirectUrl:o,guideType:r,extra:n={},successCallback:l,closeCallback:b}=this.launchArgs||{};this.$nextTick(()=>{if(this.successCallback="function"==typeof l?l:f,this.closeCallback="function"==typeof b?b:f,this.supportFastJoin){Object(h.d)(Object(a.a)({levelType:p.b.FREE},n)),Object(h.b)(this.baseAttributeInfo)?(Object(s.a)("入会中..."),Object(d.a)({attributeList:[],clickWay:0,sceneType:1,member_src_way:"900"}).then(t=>{t?this.$refs.joinNotice.launchJoinMemberNotice({onSuccessClose:this.successCallback,alias:this.alias}):Object(s.a)({type:"text",message:"入会失败，请稍后重试",zIndex:6e3}),this.$emit("onUpdateCloseStatus")})):(this.attributeInfo=this.baseAttributeInfo,this.popupShow=!0)}else{this.$emit("onUpdateCloseStatus");var O=c()(u.a.add("/wscuser/levelcenter/fill",{kdt_id:e,alias:t,guideType:r,redirectUrl:o}),"h5",e);Object(i.b)({url:"/pages/common/webview-page/index?src="+encodeURIComponent(O),type:"navigateTo",web:{type:"safeLink",safeLink:{url:O}}})}})},handleJoin(){var t=this.$refs.infoBlock.getCustomerAttributes(),e=Object(h.a)(t);e?Object(s.a)({type:"text",message:e,zIndex:6e3}):Object(d.a)({attributeList:Object(h.c)(t),clickWay:0,sceneType:1,member_src_way:"900"}).then(t=>{t?(this.onClose(),setTimeout(()=>{this.$refs.joinNotice.launchJoinMemberNotice({onSuccessClose:this.successCallback,alias:this.alias})},1e3)):(Object(s.a)({type:"text",message:"入会失败，请稍后重试",zIndex:6e3}),this.$emit("onUpdateCloseStatus"))})},handleSubmit(){var t=this.$refs.agreementBlock.getAgreeStatus();t.showAgreement?t.checked?Object(r.b)([t.id]).then(()=>{this.handleJoin()}):Object(s.a)({type:"text",message:"请先阅读并同意协议",zIndex:6e3}):this.handleJoin()},onClose(){this.popupShow=!1,this.attributeInfo={},this.$emit("onUpdateCloseStatus")}},ud:!0},O=o("9ZMt");e.default=O.default.component(b)},uaCs:function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.request=void 0;var a=o("bb6g"),s=a.__importDefault(o("US/N"));o("k83t");e.request=function(t){var e=t.url,o=a.__rest(t,["url"]);return s.default(a.__assign({path:e,withCredentials:!0,origin:"uic"},o))}}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/fast-join/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/join-notice/components/fail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.js';	define("packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("StMU",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{StMU:function(e,t,n){n.r(t);var a=n("2bgu"),r=n("jmjq"),o=n.n(r),l=n("z0eK"),s={props:{mode:{type:Number},missionList:{type:Array},levelGapInfo:{type:Object}},data:()=>({LevelMode:l.a}),computed:{needCompleteRegistrationInfo(){return this.levelGapInfo&&!1===this.levelGapInfo.isRegistrationInfoCompleted},growthValue(){return this.levelGapInfo.neededGrowth},consumeTextObject(){return this.levelGapInfo.neededMinTradeAmount?{isOnceConsume:!0,price:this.levelGapInfo.neededMinTradeAmount?o()(this.levelGapInfo.neededMinTradeAmount):""}:{isOnceConsume:!1,times:this.levelGapInfo.neededTotalTradeCount||"",hasOr:this.levelGapInfo.neededTotalTradeCount>0&&this.levelGapInfo.neededTotalTradeAmount>0,price:this.levelGapInfo.neededTotalTradeAmount?o()(this.levelGapInfo.neededTotalTradeAmount):""}},storeValue(){return this.levelGapInfo.neededStoreBalance?o()(this.levelGapInfo.neededStoreBalance):""}},methods:{handleGrowthClick(e){void 0===e&&(e={}),Object(a.b)({url:e.weappUrl||"/packages/shop/levelcenter/free/index",type:e.type||"navigateTo",web:{type:"safeLink",safeLink:{url:e.url||"/wscuser/levelcenter"}}})},handleConsumeClick(){Object(a.b)({url:"/pages/home/dashboard/index",type:"switchTab",web:{type:"safeLink",safeLink:{url:"/wscshop/showcase/homepage"}}})},handleStoreClick(){Object(a.b)({url:"/packages/pre-card/recharge/index",type:"navigateTo",web:{type:"safeLink",safeLink:{url:"/pay/new_prepaid_balance_recharge"}}})}},ud:!0},d=n("9ZMt");t.default=d.default.component(s)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/join-notice/components/fail/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/join-notice/components/success/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/join-notice/components/success/index.js';	define("packages/goods-minor/@y/tuc/src/join-notice/components/success/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SIsU",Object.assign({},require("~/v.js").modules,{SIsU:function(t,i,s){s.r(i);var r={props:{giftBag:{type:Object}},computed:{showCoupon(){return this.giftBag.couponList&&Array.isArray(this.giftBag.couponList)&&this.giftBag.couponList.length>0},showGift(){return this.giftBag.presentList&&Array.isArray(this.giftBag.presentList)&&this.giftBag.presentList.length>0},showPoint(){return this.giftBag.points&&this.giftBag.points>0},couponCount(){return this.giftBag.couponList&&Array.isArray(this.giftBag.couponList)&&this.giftBag.couponList.length>0?this.giftBag.couponList.reduce((t,i)=>t+(i.number||0),0):""},giftCount(){return this.giftBag.presentList&&Array.isArray(this.giftBag.presentList)&&this.giftBag.presentList.length>0?this.giftBag.presentList.reduce((t,i)=>t+(i.number||0),0):""},pointCount(){return this.giftBag.points||""}},methods:{handleConfirm(){this.$emit("onConfirm")}},ud:!0},e=s("9ZMt");i.default=e.default.component(r)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/join-notice/components/success/index.js");
 		__wxRoute = 'packages/goods-minor/@y/tuc/src/join-notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/tuc/src/join-notice/index.js';	define("packages/goods-minor/@y/tuc/src/join-notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3Vie",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"3Vie":function(s,e,i){i.r(e);var o=i("AGZf"),t=i("jggy"),c=i("HJxx"),a=i("z0eK"),h=()=>{},l={data:()=>({show:!1,joinSuccess:!1,levelGroupMode:1,levelGapInfo:{},missionList:[],giftBag:{}}),created(){this.onSuccessClose=h},methods:{launchJoinMemberNotice(s){void 0===s&&(s={});var{alias:e}=s;this.onSuccessClose=s.onSuccessClose||h;var i={};e&&(i.alias=e),Object(t.a)(i).then(s=>{var{isSuccess:e,levelGroupMode:i,levelGapInfo:h={},hasGift:l,giftBag:u={}}=s;this.levelGroupMode=i,this.joinSuccess=e,this.levelGapInfo=h,!e||l&&Object(c.a)(u)?e&&l&&Object(c.a)(u)?(this.show=!0,this.giftBag=u):e||i!==a.a.GROWTH?e||i===a.a.GROWTH?o.a.fail("入会失败，请稍后重试"):this.show=!0:Object(t.b)().then(s=>{var e=Object(c.b)(s);this.missionList=e,this.show=!0}):(o.a.success("入会成功"),setTimeout(()=>{this.onSuccessClose()},500))})},onClose(){this.joinSuccess&&this.onSuccessClose(),this.show=!1},handleSuccessConfirm(){this.onSuccessClose(),this.show=!1}},ud:!0},u=i("9ZMt");e.default=u.default.component(l)}})); 
 			}); 	require("packages/goods-minor/@y/tuc/src/join-notice/index.js");
 		__wxRoute = 'packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.js';	define("packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PQWA",Object.assign({},require("~/v.js").modules,{PQWA:function(t,e,o){o.r(e);var i={props:{show:{type:Boolean,default:!1},title:{type:String,default:""},whiteSpace:{type:String,default:"pre-line"},buttonText:{type:String,default:"我知道了"},btnTextColor:{type:String,default:""},buttonColor:{type:String,default:"#ee0a24"},themeColors:{type:Object,default:()=>({})}},data:()=>({initialShow:!1}),computed:{btnTextStyle(){return"color: "+(this.btnTextColor||"#fff")}},watch:{show(t){t&&!this.initialShow&&(this.initialShow=!0)}},methods:{onClose(){this.$emit("close")}},ud:!0},r=o("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/goods-minor/@y/wsc-tee-trade-common/components/InfoDialog.js");
 		__wxRoute = 'packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.js';	define("packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lwRR",Object.assign({},require("~/v.js").modules,{lwRR:function(t,e,o){o.r(e);o("YeA1");var l={name:"order-action-sheet",props:{show:Boolean,title:String,showClose:{type:Boolean,default:()=>!0},buttonText:String,buttonPlain:Boolean,bodyBackgroundColor:{type:String,value:"#f7f8fa"},popupClass:String,bodyStyle:String,scroll:{type:Boolean,value:!0},closeOnConfirm:{type:Boolean,default:()=>!0},useBottomSlot:Boolean,useCloseIconSlot:Boolean,color:{type:String,value:""},btnTextColor:{type:String,default:""},disablePadding:{type:Boolean,value:!1},themeColors:{type:Object,default:()=>({})},customStyle:String,overlayStyle:String,zIndex:{type:Number,default:100}},data:()=>({initialShow:!1}),computed:{IBodyStyle(){return"background-color: "+this.bodyBackgroundColor+"; "+this.bodyStyle},btnTextStyle(){return"color: "+(this.btnTextColor||"#fff")}},watch:{show:{handler(t){t?(!this.initialShow&&(this.initialShow=!0),this.displayTimer&&clearTimeout(this.displayTimer)):this.displayTimer=setTimeout(()=>{this.initialShow=!1},600)},immediate:!0}},methods:{onConfirm(){this.$emit("confirm"),this.closeOnConfirm&&this.onClose()},onClose(){this.$emit("close")}},ud:!0},i=o("9ZMt");e.default=i.default.component(l)}})); 
 			}); 	require("packages/goods-minor/@y/wsc-tee-trade-common/components/OrderActionSheet.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("B7Cb",Object.assign({},require("~/v.js").modules,{B7Cb:function(e,t,a){a.r(t);var s={props:{channel:{type:Object,required:!0,default:null},scale:{type:String,default:"1"},customStyle:{type:String,default:""}},data(){return{className:this.getClassName()}},computed:{style(){return"transform: scale("+this.scale+"); "+this.customStyle}},watch:{channel(){this.className=this.getClassName()}},methods:{getClassName(){return"zan-pay__icon--"+this.channel.payChannel.toLowerCase()}}},r=a("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SX67",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{SX67:function(e,a,t){t.r(a);var n=t("5P7O"),l={props:{themeColor:{type:String,required:!0},channel:{type:Object,required:!0},selected:{type:Object,required:!0}},computed:{cx(){var{available:e}=this.channel;return{channel:Object(n.a)("channel",{disabled:!e}),label:Object(n.a)("label",e?"normal":"disabled"),center:Object(n.b)("center"),instalment:Object(n.a)("instalment"),activeSign:Object(n.a)("active-sign")}},balanceDesc(){var{balance:e,availableDesc:a}=this.channel;return e&&a},channelNotice(){var{balance:e,channelNotice:a,availableDesc:t}=this.channel;return a||!e&&t}},methods:{onClick(){var e,{channel:a}=this;!a.available||null!=(e=a.ext)&&e.instalments||this.$emit("change",a)}},ud:!0},c=t("9ZMt");a.default=c.default.component(l)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/channel.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+wrX",Object.assign({},require("~/v.js").modules,{"+wrX":function(e,r,t){t.r(r);var n={props:{show:{type:Boolean,required:!0},height:String,themeColor:{type:String,required:!0},selected:{type:Object,required:!0},channels:{type:Array,required:!0}},methods:{onChange(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];this.$emit("change",...r)}},ud:!0},i=t("9ZMt");r.default=i.default.component(n)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/list.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jvV0",Object.assign({},require("~/v.js").modules,{jvV0:function(e,r,t){t.r(r);var u={props:{length:Number},data:()=>({seq:[1,2,3,4,5,6]}),ud:!0},s=t("9ZMt");r.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uN59",Object.assign({},require("~/v.js").modules,{uN59:function(r,e,t){t.r(e);var o={props:{show:Boolean,login:String,mobile:String},data(){return{password:this.login}},computed:{hintText(){return"为了保障你的账户安全，请输入手机账号"+this.mobile+"的登录密码"}},methods:{onPasswordChange(r){var{value:e}=r;this.password=e}}},s=t("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DAlb",Object.assign({},require("~/v.js").modules,{DAlb:function(t,e,s){s.r(e);var i={props:{show:Boolean,password:String,height:String,overlayStyle:String},computed:{length(){var t;return(null==(t=this.password)?void 0:t.length)||0}},methods:{onInput(t){if(6!==this.length){var e=""+this.password+t;this.$emit("update",e),6===e.length&&this.$emit("full",e)}},onDelete(){if(6!==this.length&&0!==this.length){var t=this.password.slice(0,-1);this.$emit("update",t)}}},ud:!0},r=s("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mhyd",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{mhyd:function(e,t,n){n.r(t);var a=n("5P7O"),s={CHANGE_PAY:"有赞零钱支付",ECARD:"有赞E卡支付",PRIOR_USE:"先用后付",INSTALMENT:"有赞分期支付",ALIPAY_WAP:"支付宝支付",ALIPAY_AGREEMENT:"支付宝支付",ALIPAY_APPLET:"支付宝支付",ALIPAY_FLOWER:"花呗支付",ALIPAY_HBFQ:"花呗分期支付"},r={props:{channel:{type:Object,required:!0},instalment:{type:Object,required:!1,default:void 0}},data:()=>({classnames:{selected:Object(a.a)("selected")+" "+Object(a.b)("center")}}),computed:{displayName(){return(s[this.channel.payChannel]||this.channel.payChannelName)+(this.instalment?"（"+this.instalment.num+"期）":"")}},ud:!0},c=n("9ZMt");t.default=c.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/components/selected.js");
 		__wxRoute = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js';	define("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("f5uc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"23p4":function(e,t,a){a.d(t,"g",function(){return r}),a.d(t,"f",function(){return c}),a.d(t,"b",function(){return o}),a.d(t,"e",function(){return l}),a.d(t,"a",function(){return s}),a.d(t,"d",function(){return i}),a.d(t,"c",function(){return n});var s,i,n,r="fail jsapi has no permission",c={bank_card:"credit_mock",instalment:"instalment_mock"},o={shouldWrap:!1,availableStatus:"AVALIABLE",balance:"",balanceDesc:"",color:"#44BB00",availableDesc:"",available:!0,recommend:!1,channelType:"INNER_NO_VARIFY",valueCardNo:""},l={info:function(){},warn:function(){},error:function(){}};!function(e){e[e.Agreement=1]="Agreement"}(s||(s={})),function(e){e[e.ApplySuccess=0]="ApplySuccess",e[e.ApplyFail=1]="ApplyFail",e[e.Processing=2]="Processing",e[e.BuyerPaid=3]="BuyerPaid",e[e.Success=4]="Success",e[e.Fail=5]="Fail",e[e.Closed=6]="Closed",e[e.Bounce=7]="Bounce"}(i||(i={})),function(e){e.Unauthorized="UNAUTHORIZED",e.Authorizing="AUTHORIZING",e.Authorized="AUTHORIZED"}(n||(n={}))},"F/Kf":function(e,t,a){a.d(t,"a",function(){return i});var s=a("bb6g"),i=function(e){function t(t,a,s,i){var n=e.call(this,a)||this;return n.type=t,n.message=a,n.data=s,n.name="收银台支付异常",i&&(n.stack=i),n}return Object(s.__extends)(t,e),t}(Error)},Laof:function(e,t,a){var s,i;a.d(t,"b",function(){return s}),a.d(t,"a",function(){return i}),function(e){e[e.Consumer=0]="Consumer",e[e.Merchant=1]="Merchant"}(s||(s={})),function(e){e[e.False=0]="False",e[e.True=1]="True"}(i||(i={}))},aDHN:function(e,t,a){a.d(t,"a",function(){return r});var s=a("bb6g"),i=a("23p4"),n=a("bErL");var r=function(){function e(e,t){void 0===e&&(e=function(){return Promise.resolve({})}),void 0===t&&(t=i.e),this.request=e,this.skynet=t,this.params={channel_change_count:0,list_stay_time:0,open_list_latest_time:0,start_pay_first_time:0,start_pay_latest_time:0,client_pay_success_time:0,server_pay_success_time:0,client_prepay_start_time:0,server_prepay_start_time:0,client_prepay_success_time:0,server_prepay_success_time:0,start_pay_latest_to_client_pay_success_time:0,start_pay_first_to_client_prepay_success_time:0,start_pay_latest_to_client_prepay_success_time:0,client_prepay_success_to_client_pay_success_time:0,server_prepay_success_to_server_pay_success_time:0,client_prepay_start_to_client_prepay_success_time:0,start_pay_first_to_client_pay_success_time:0,start_pay_first_to_server_pay_success_time:0,start_pay_latest_to_server_pay_success_time:0,start_pay_first_to_server_prepay_success_time:0,start_pay_latest_to_server_prepay_success_time:0,component:"cashier_zan_pay"}}return e.prototype.getParams=function(){return this.params},e.prototype.getUUID=function(){return this.tracker.getLogParams().user.uuid},e.prototype.track=function(e,t){try{this.tracker.log({et:"custom",ei:e,en:(a=e,i=Object.keys(n.b).find(function(e){return n.b[e]===a})||"",n.a[i]||""),params:Object(s.__assign)(Object(s.__assign)(Object(s.__assign)({},this.params),t),{component:"cashier_zan_pay"})})}catch(e){this.skynet.error("埋点上报失败",{message:e.message,stack:e.stack,params:this.params})}var a,i},e.prototype.mergeParams=function(e){try{for(var t=0,a=Object.entries(e);t<a.length;t++){var s=a[t],i=s[0],n=s[1];null!=n&&(this.params[i]=n)}null!=e.kdt_id&&this.tracker.setEvent({si:String(e.kdt_id)}),null!=e.buyer_id&&this.tracker.setUser({li:String(e.buyer_id)}),null!=e.kdt_id&&this.tracker.setUser({m:String(e.mobile)})}catch(e){this.skynet.warn("埋点参数合并失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})}},e.prototype.trackPaySuccess=function(){try{this.mergeParams({client_pay_success_time:Date.now()});var e=this.params,t=e.start_pay_latest_time,a=e.client_prepay_success_time,s=e.client_pay_success_time,i=t?s-t:0,r=a?s-a:0;this.mergeParams({start_pay_latest_to_client_pay_success_time:i,client_prepay_success_to_client_pay_success_time:r}),this.track(n.b.PaySuccess)}catch(e){this.skynet.warn("支付成功事件上报失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})}},e.prototype.readCache=function(e){var t=this;return this.request({method:"GET",origin:"cashier",path:"assets/api/union/track/params/"+e}).then(function(e){if(e&&"string"==typeof e){var a=JSON.parse(e);t.mergeParams(a)}}).catch(function(e){t.skynet.warn("读取埋点缓存失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})})},e}()},bErL:function(e,t,a){var s,i;a.d(t,"b",function(){return s}),a.d(t,"a",function(){return i}),function(e){e.StartPay="cashier_start_pay",e.StartPayClick="cashier_start_pay_click",e.PrepayStart="cashier_client_prepay_start",e.PrepaySuccess="cashier_client_prepay_success",e.PrepayFail="cashier_client_prepay_fail",e.PayActionAbort="pay_action_abort",e.PaySuccess="cashier_client_pay_success",e.PaywaySelectDecide="payway_select_decide",e.SelectPayToolFromList="select_pay_tool_from_list",e.RecommandPaywayClick="recomend_payway_click",e.BeforeCreditAuthorization="before_credit_authorization",e.CreditAuthorizationSuccess="credit_authorization_success",e.CreditAuthorizationFail="credit_authorization_fail",e.CreditAuthorizationFinally="credit_authorization_finally",e.CloseCashier="close_cashier",e.Ready="cashier_ready",e.ShowList="cashier_show_list",e.ChangeChannel="cashier_change_channel",e.Wxh5DowngradePay="wxh5_downgrade_pay"}(s||(s={})),function(e){e.StartPay="开始支付流程",e.StartPayClick="开始支付流程",e.PrepayStart="发起预支付",e.PrepaySuccess="预支付成功",e.PrepayFail="预支付失败",e.PayActionAbort="支付动作中断",e.PaySuccess="支付成功",e.PaywaySelectDecide="确认选择支付方式",e.SelectPayToolFromList="在支付方式列表选中支付方式",e.RecommandPaywayClick="点击推荐支付方式",e.BeforeCreditAuthorization="调用信用授权之前",e.CreditAuthorizationSuccess="信用授权成功",e.CreditAuthorizationFail="信用授权失败",e.CreditAuthorizationFinally="信用授权结束",e.CloseCashier="关闭收银台",e.Ready="初始化完成",e.ShowList="展示支付方式列表页",e.ChangeChannel="更换支付方式"}(i||(i={}))},exEQ:function(e,t,a){a.d(t,"c",function(){return n}),a.d(t,"a",function(){return r.a}),a.d(t,"b",function(){return r.b});var s,i=a("8mzt");s=i.a;var n={info:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"info",name:e,message:JSON.stringify(t)})}catch(e){}},warn:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"warn",name:e,message:JSON.stringify(t)})}catch(e){}},error:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"error",name:e,message:JSON.stringify(t)})}catch(e){}}},r=a("c4zd")},f5uc:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("ANY2"),n=a("8Ulw"),r=a("AGZf"),c=a("exEQ"),o=a("Laof"),l=a("iKV5"),h=a("bErL"),_=a("F/Kf"),y=a("SEvj"),p=a("xyqL"),u=a("bdYe"),m=a.n(u),d=a("exMg"),g=a.n(d),f=a("jmjq"),v=a.n(f),P={props:{customClass:String,mobile:String,height:[String,Number],traceId:[String,Number],biz:{type:String,required:!0},amount:{type:Number,required:!0},themeColor:{type:String,required:!0},excludePayChannels:{type:Array,default:()=>[]},disablePayChannels:{type:Array,default:()=>[]}},data:()=>({selected:null,channels:null,showList:!1,showPayPasser:!1,showPayLogin:!1,showDialog:!1,showQRCode:!1,showCopyLink:!1,qrCodeUrl:"",copiedLink:"",payPass:"",loginPass:"",instalment:null,dialogOptions:Object(s.a)({},y.d)}),computed:{computedHeight(){var{height:e}=this;return"number"==typeof e?e+"px":e},filteredChannels(){var{channels:e,excludePayChannels:t,amount:a,disablePayChannels:i}=this;return e&&e.filter(e=>t.every(t=>t!==e.payChannel)).map(e=>{var t=i.find(t=>t.payChannel===e.payChannel);if(t)return Object(s.a)({},e,{available:!1,channelNotice:t.message});var{max:n=[],min:r=[]}=e.price||{},[c=1/0,l="该支付方式暂不可使用"]=n||[],[h=0,_="该支付方式暂不可使用"]=r||[];if(a>c)return Object(s.a)({},e,{available:!1,channelNotice:l});if(a<h)return Object(s.a)({},e,{available:!1,channelNotice:_});if(e.ext&&e.ext.instalments){var{instalmentFreeChargeAmountLimit:y={}}=e.ext;return Object(s.a)({},e,{ext:Object(s.a)({},e.ext,{instalments:e.ext.instalments.map((e,t)=>{var i;return Object(s.a)({},e,{chargePayer:a>=(y.min||0)&&a<=(null!=(i=y.max)?i:1/0)?e.chargePayer:o.b.Consumer,amount:v()(m()(a,e.num)),charges:v()(g()(m()(a,e.num),e.rate)),totalCharges:v()(g()(a,e.rate)),defaultChose:!t})})})})}if(e.balance&&Number(e.balance)<a)return Object(s.a)({},e,{available:!1,channelNotice:"剩余可用余额不足"});return e}).sort(l.a)}},watch:{selected(e){e&&(this.$emit("change",e.payChannel),this.ctx.event.emit("cashier:change",e.payChannel))},filteredChannels(e){var t,{selected:a,amount:s}=this;if(e&&s>0&&(!a||null==(t=e.find(e=>e.payChannel===a.payChannel))||!t.available||e.every(e=>e.payChannel!==a.payChannel))){var i,n,r=e.find(e=>e.available);if(this.selected=r,this.instalment=(null==(i=r.ext)?void 0:i.instalments.find(e=>e.defaultChose))||null,r)this.payService.tracker.mergeParams({pay_channel:r.payChannel,selected_instalment_num:null==(n=this.instalment)?void 0:n.num})}}},async created(){var e=this,t=await a.e("packages/async-main/chunk").then(a.bind(null,"J4S/")),s=Object(i.a)(t.default);this.payService=new s({rantaCtx:this.ctx,biz:this.biz||"unknown",type:"PRE",useTypeRouter:!1,onPaySuccessSync:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];var i=e.ctx.process.invoke("onPaySuccessSync",...a);return Promise.all(i)},onPaySuccess:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];e.$emit("pay-success",...a)},onCashierFail:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];e.$emit("error",...a)},onNavigate:()=>{this.$emit("navigate")}}),this.ctx.process.define("pay",this.pay),this.payService.init({"update-event-emitter":this.createSetter("EE"),"copy-link":this.copyLink,"show-pay-passer":this.createSetter("showPayPasser",!0),"close-pay-passer":this.createSetters(["showPayPasser",!1],["payPass",""]),"show-pay-login":this.createSetter("showPayLogin",!0),"close-pay-login":this.createSetters(["showPayLogin",!1],["loginPass",""]),"show-dialog":this.openDialog,"close-dialog":this.closeDialog,"show-all":this.createSetter("showAll",!0),createTracker:n.a,toast:this.toast,clear:this.clear}).then(()=>{var{kdt_id:e,buyer_id:t}=this.payService.tracker.getParams(),a=Date.now()+"-"+e+"-"+t+"-"+this.traceId;this.cashierTraceId=a,Object(c.b)({path:"assets/api/union/"+this.biz+"/pre-channels",data:{cashierTraceId:a,cashierBizExt:JSON.stringify({PRIOR_USE_PAY:"v1",CHANGE_PAY:"v1",BANK_CARD_PAY:"v1",INSTALMENT_PAY:"v1",ALIPAY_HBFQ:"v1",ALIPAY_APPLET_PAY:"v1",WX_APP_PAY:"v1",ALIPAY_FLOWER_PAY:"v1",ALIPAY_AGREEMENT_PAY:"v1"}),excludePayTools:this.excludePayChannels.join(",")}}).catch(e=>{var t=Object(p.a)();return c.c.error("支付方式查询失败 "+(e.message||e.msg)+" 降级到默认支付方式 biz: "+this.biz,{error:e,message:e.message,msg:e.msg,code:e.code,status:e.status,name:e.name,channels:t}),t}).then(e=>{this.channels=e||Object(p.a)(),this.payService.payChannels=e,this.unwatchPreferredPayChannel=this.ctx.watch("preferredPayChannel",e=>{if(e){this.ctx.data.preferredPayChannel="";var t=this.channels.find(t=>t.payChannel===e&&t.available);t&&(this.selected=t)}}),this.payService.tracker.mergeParams({cashier_trace_id:a,from_biz:this.biz,pay_channels:e.map(e=>e.payChannel).join(","),exclude_pay_channels:this.excludePayChannels.join(","),disable_pay_channels:this.disablePayChannels.map(e=>e.payChannel).join(","),ready_time:Date.now(),list_stay_time:0}),this.payService.tracker.track(h.b.Ready)})})},destroyed(){this.ctx.process.undef("pay",this.pay),this.unwatchPreferredPayChannel&&this.unwatchPreferredPayChannel()},methods:{doShowList(){this.showList=!0,this.payService.tracker.mergeParams({list_opened:!0,open_list_latest_time:Date.now()}),this.payService.tracker.track(h.b.ShowList)},closeList(){this.showList=!1;var{tracker:e}=this.payService,{list_stay_time:t,open_list_latest_time:a}=e.getParams();e.mergeParams({list_stay_time:t+(Date.now()-a)})},onChannelChange(e){this.closeList(),this.selected=e,this.payService.tracker.mergeParams({pay_channel:e.payChannel}),this.payService.tracker.track(h.b.ChangeChannel,{last_pay_channel:this.selected.payChannel})},createSetter(e,t){return a=>{this[e]=null!=t?t:a}},createSetters(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return()=>{for(var e of t){var[a,s]=e;this[a]=s}}},toast(e){var{mask:t,title:a,icon:s,duration:i}=e;if("loading"===s){var n={message:a,duration:i};return t&&(n.overlay=!0,n.forbidClick=!0),r.a.loading(n)}return Object(r.a)(e)},clear:r.a.clear,checkCashOnDeliveryFlow(){return this.dialogOptions.message===y.b},openDialog(e){this.dialogOptions=Object(s.a)({},y.d,e),this.showDialog=!0},onQRCodeClose(){this.showQRCode=!1},onDialogConfirm(){if(this.checkCashOnDeliveryFlow())this.$$emit("do-pay",y.a);else{if(this.dialogOptions.message===y.c){var e;this.$$emit("pay-success",{payChannel:null==(e=this.active)?void 0:e.payChannel}),this.$$emit("cancel-polling-pay-status");var t=Date.now();return this.$$emit("view-payload",{click_copy_link_to_click_pay_success_time:e=>e.click_copy_link_time?t-e.click_copy_link_time:0,show_copy_link_latest_to_click_pay_success_time:e=>e.show_copy_link_latest_time?t-e.show_copy_link_latest_time:0,click_pay_success_time:()=>t}),void this.$$emit("view-track",h.b.PaySuccessFromCopyLink)}this.$$emit("exception-confirm")}},onDialogCancel(){if(this.checkCashOnDeliveryFlow())this.showDialog=!1;else{if(this.dialogOptions.message===y.c){this.showCopyLink=!1,this.doShowList(),this.$$emit("cancel-polling-pay-status");var e=Date.now();return this.$$emit("view-payload",{click_copy_link_to_click_change_channel_time:t=>t.click_copy_link_time?e-t.click_copy_link_time:0,show_copy_link_latest_to_click_change_channel_time:t=>t.show_copy_link_latest_time?e-t.show_copy_link_latest_time:0,click_change_channel_time:()=>e}),void this.$$emit("view-track",h.b.ChangeChannelFromCopyLink)}this.$$emit("exception-cancel")}},closeDialog(){this.showDialog=!1},onPayPassForget(){this.$$emit("paypass-forget")},onPayPassUpdate(e){this.payPass=e},onPayPassCheck(e){this.$$emit("exception-confirm",e)},onPayPassClose(){this.showPayPasser=!1,this.payPass="",this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onPayLoginClose(){this.showPayLogin=!1,this.loginPass="",this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onPayLoginChange(e){this.loginPass=e},onPayLoginSubmit(e){this.$$emit("exception-confirm",e)},onPayLoginForget(){this.$$emit("paylogin-forget")},$$emit(){this.EE&&this.EE.emit(...arguments)},copyLink(e){this.copiedLink=e,this.showCopyLink=!0,setTimeout(()=>{this.$$emit("view-payload",{show_copy_link_latest_time:()=>Date.now()})},300)},closeCopyLink(){this.showCopyLink=!1,this.show=!0,this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onCopy(){var e=Date.now();this.$$emit("view-payload",{click_copy_link_time:()=>e,show_copy_link_latest_to_click_copy_link_time:t=>t.show_copy_link_latest_time?e-t.show_copy_link_latest_time:0}),this.$$emit("view-track",h.b.CopyLink);Object(r.a)("复制成功",{duration:2e3}),setTimeout(()=>{var e;this.openDialog({message:y.c,cancelButtonText:"更换支付方式",showCancelButton:!0,confirmButtonText:"已完成支付"}),this.$$emit("polling-pay-status"),null==(e=this.EE)||e.once("polling-pay-status-finish",()=>{this.closeDialog(),this.doShowList(),this.showCopyLink=!1})},2e3)},pay(e){var t,a;if(this.selected){var{payService:s}=this;try{var{tracker:i}=s,n=Date.now();i.mergeParams({start_pay_latest_time:n}),i.getParams().start_pay_first_time||i.mergeParams({start_pay_first_time:n}),i.mergeParams({ready_time_to_prepay_start_time:n-i.getParams().ready_time})}catch(e){}s.updatePayContext(e),s.track_StartPay(this.payService.context.payData),s.doPay(this.selected.payChannel,{instalmentNum:null==(t=this.instalment)?void 0:t.num,instalmentChargePayer:null==(a=this.instalment)?void 0:a.chargePayer})}}},ud:!0},k=a("9ZMt");t.default=k.default.component(P)},iKV5:function(e,t,a){function s(e,t){return!e.available&&t.available?1:e.available&&!t.available?-1:0}a.d(t,"a",function(){return s})}})); 
 			}); 	require("packages/goods-minor/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.js';	define("packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rWZn",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{rWZn:function(e,s,o){o.r(s);var r=o("9ZMt"),t=o("RC8l"),a=o("YeA1"),i={name:"CertDetailCom",props:{show:Boolean,close:Function,isWsc:Boolean},methods:{onClose(){this.$emit("close")},onNavigate(){var e=this.isWsc?t.a.WSC:t.a.RETAIL,{dmc:s}=Object(a.a)();s.navigate(e)}},ud:!0};s.default=r.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/components/cert-info-com.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.js';	define("packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("j5IM",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{j5IM:function(s,t,e){e.r(t);var i=e("ddwB"),o={data:()=>({isShow:!1,showPopup:!1,isWsc:!0}),computed:{content:()=>"当前为商城预览版，商家经营资质提交中。"},created(){Object(i.a)().then(s=>{var{isShow:t,status:e,isWsc:i}=s;this.ctx.data.shopCertConfig={isShow:t,status:e},this.ctx.data.isWsc=i,this.isShow=t,this.isWsc=i})},methods:{triggerPopup(){this.showPopup=!this.showPopup}},ud:!0},r=e("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-shop-shop-cert-notice-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.js';	define("packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ksiR",Object.assign({},require("~/v.js").modules,{ksiR:function(e,r,t){t.r(r);var s={props:{shopInfo:{type:Object},fastJoinHeaderInfo:{type:Object}},ud:!0},o=t("9ZMt");r.default=o.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/FastJoinHeader.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.js';	define("packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9P7Q",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"9P7Q":function(t,e,s){s.r(e);var a=s("Fcif"),o=s("YeA1"),r=s("PBCL"),n={data:()=>({show:!1,launchArgs:{},shopInfo:{},fastJoinHeaderInfo:{},userInfo:{}}),created(){var t=this;Object(o.b)(this,["kdtId"]),Object(o.e)(this,{launchFastJoinSDK:function(e){return void 0===e&&(e={}),t.launchFastJoinSDK(e)}}),this.userInfo=this.ctx.data.userInfo,this.unwatchUserInfo=this.ctx.watch("userInfo",t=>{this.userInfo=t})},beforeDestory(){this.unwatchUserInfo()},methods:{launchFastJoinSDK(t){var e=this.ctx.logger.getLogParams,s=this.$getPageQuery();this.launchArgs=Object(a.a)({},t,{kdtId:this.kdtId,extra:{getLogParamsFunc:e,pageQuery:s}}),this.show=!0},onUpdateShopInfo(t){this.shopInfo=t},onUpdateHeadType(t){void 0===t&&(t=r.a.Normal),this.fastJoinHeaderInfo={type:t},this.ctx.data.fastJoinHeaderInfo={type:t}},onUpdateCloseStatus(){this.show=!1}},ud:!0},i=s("9ZMt");e.default=i.default.component(n)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-user-fast-join-sdk-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Z6AG",Object.assign({},require("~/v.js").modules,{Z6AG:function(e,t,o){o.r(t);var r={name:"detail",props:{shopBaseInfo:Object,goodsBaseInfo:Object,haitaoDesc:Object,goodsPriceIntro:Object},ud:!0},s=o("9ZMt");t.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/components/detail/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aQSB",Object.assign({},require("~/v.js").modules,{aQSB:function(t,e,s){s.r(e);var a=s("Fcif"),i=s("YeA1"),o=s("NHEX"),n=s.n(o),r=s("9ZMt"),l=s("Tewj"),d=s("US/N"),h=0,c=1,u={GoodsDetail:"goods",FAQ:"faq",Sales:"sales",Goods:"goods",Auction:"auction"},f=t=>{var{alias:e,type:s,kdtId:a}=t;return{path:"GoodsFast",query:{alias:e,detail_type:s,kdt_id:a}}},p={props:{placeholder:String},data(){var{shopConfig:t={},shopBaseInfo:e={},goodsBaseInfo:s={},serverStatus:a={},staticConfig:i={},env:o={},umpActivityData:{currentActivity:n={}}={}}=r.default.getGlobal("GOODS_DATA")||{};return{shopConfig:t,staticConfig:i,shopBaseInfo:e,goodsBaseInfo:s,serverStatus:a,currentActivity:n,env:o,pid:"goods-detail"+Math.random(),TAB_TYPE:u,showTabs:!1,tabs:[],eTabs:null,activeType:"",featureComponents:[],extraData:{},showBuyRecordListStyle:!1,eShowDesc:!0,showDetailTitleH5:!1,cloudShowDetailInfo:!0,isStartRender:!1}},logicData:()=>({offlineId:0,buyerId:0,themeColors:{},shopMetaInfo:{},goodsPriceInfo:{}}),computed:{isShowDetailInfo(){return this.activeType===u.GoodsDetail&&this.cloudShowDetailInfo&&this.eShowDesc},showDetailTitle(){return this.featureComponents.length},finalTabs(){return this.eTabs||this.tabs},isNormalTplStyle(){var{itemDetailTplStyle:t}=this.goodsBaseInfo;return!(1===t&&"web"===r.default.getEnv())},simpleTabs(){var{alias:t}=this.goodsBaseInfo,{kdtId:e}=this.shopBaseInfo,s=[{type:u.Goods,desc:this.isNormalTplStyle?"商品详情":"查看商品详情",link:f({alias:t,kdtId:e,type:u.Goods})}];return this.showBuyRecordListStyle&&s.push({type:u.Sales,desc:"成交记录",link:f({alias:t,kdtId:e,type:u.Sales})}),s},detailTabs(){},extra(){var t,{alias:e,title:s,pictures:a}=this.goodsBaseInfo,{price:i,oldPrice:o}=this.goodsPriceInfo,n={kdt_id:this.shopBaseInfo.kdtId,source:"goods",endpoint:"wx",detail:JSON.stringify({alias:e,name:s,price:i||"",originPrice:o||"",imgs:(a||[]).map(t=>t.url).slice(0,2)})};return this.offlineId&&(n.site_id=this.offlineId),{appId:null==(t=getApp())?void 0:t.getAppId(),kdtId:this.shopBaseInfo.kdtId,businessId:"",offlineId:this.offlineId,buyerId:this.buyerId,hqKdtId:this.shopBaseInfo.rootKdtId,sourceParam:JSON.stringify(n)}}},watch:{activeType(t){this.ctx.data.activeType=t,t===u.GoodsDetail&&this.ctx.cloud.invoke("beforeDetailInfoRender").then(()=>{this.cloudShowDetailInfo=!0}).catch(()=>{this.cloudShowDetailInfo=!1})}},created(){var t=this;this.getTabs(),this.initExtradata(),this.initGoodsDetail(),Object(i.b)(this,["themeColors","shopMetaInfo","staticConfig","serverStatus","currentActivity","offlineId","buyerId"]),Object(i.b)(this,{shopConfig:()=>this.getTabs()}),Object(i.b)(this,{goodsPriceInfo:()=>this.initExtradata()}),Object(i.b)(this,{distribution:()=>this.handleFetchLocation()}),Object(i.c)(this,["goodsBaseInfo","shopBaseInfo","env"],{callback:()=>{this.setPriceIntro(),this.setHaitaoDesc(),this.initExtradata(),this.initGoodsDetail()}}),Object(i.d)(this,{goodsSetupReady:()=>{this.getTabs()},"components:change":function(e){var s;void 0===e&&(e=[]),t.showDetailTitleH5=(null==(s=e)?void 0:s.length)>0}}),Object(i.e)(this,{getNavItemTop:function(e){return void 0===e&&(e={}),new Promise(s=>{t.createSelectorQuery().select("#js-nav-detail").boundingClientRect().exec(t=>{var i=t[0]?t[0].top:0;s(Object(a.a)({},e,{goodsDetailBlock:i}))})})},hideTabs:()=>(this.showTabs&&(this.showTabs=!1,this.eTabs=null),!1),setTabs:function(e){return void 0===e&&(e=[]),t.eTabs=e,t.showTabs=!0,e},setActiveTab:t=>{var e=-1;this.finalTabs.forEach((s,a)=>{var{type:i}=s;i===t&&(e=a)}),-1!==e&&this.handleTabChange({index:e})},setShowDesc:t=>{this.eShowDesc=!!t}});var e=setTimeout(()=>{!this.isStartRender&&(this.isStartRender=!0),clearTimeout(e)},5e3);l.default.once("onPageScroll",()=>{this.isStartRender=!0,e&&clearTimeout(e)},this)},methods:{setPriceIntro(){this.ctx.cloud.emit("onPriceIntroDataChange",{shopName:this.shopBaseInfo.name,goodsPriceIntro:this.staticConfig.goodsPriceIntro})},setHaitaoDesc(){this.ctx.cloud.emit("onHaitaoDescChange",Object(a.a)({},this.staticConfig.haitaoDesc,{isHaitao:!!this.goodsBaseInfo.isHaitao}))},handleFetchLocation(){var{kdtId:t}=this.shopBaseInfo;this.ctx.lambdas.getUserInfo({kdtId:t}).then(t=>{var e,a,i;null!=t&&null!=(e=t.state)&&e.protocol&&null!=(a=this.ctx.data)&&null!=(i=a.distribution)&&i.supportSelfFetch&&s.e("packages/async-main/chunk").then(s.bind(null,"7y9c")).then(t=>{var{registerLocation:e}=t;e()})})},getTabs(){var t=[{type:u.GoodsDetail,desc:"商品详情"}];this.getBuyRecordListStyle(),this.tabs=t,this.ctx.data.detailTabs=t,this.activeType=t[0].type,this.showTabs=t.length>1},handleTabChange(t){var e=this.finalTabs[t.index]||{};this.activeType=e.type,this.ctx.process.invoke("detailTabClick",Object(a.a)({},e,{index:t.index}))},getBuyRecordListStyle(){var{showBuyRecord:t,goodsDetailBuyRecord:e=null}=this.shopConfig,s=t?[h,c]:[];if(e)try{s=JSON.parse(e)||s}catch(t){}return this.showBuyRecordListStyle=s.indexOf(h)>-1,this.showBuyRecordListStyle},initExtradata(){if(this.goodsBaseInfo&&this.goodsPriceInfo){var{pictures:t=[],alias:e,title:s}=this.goodsBaseInfo,{price:a}=this.goodsPriceInfo,i={name:s,alias:e,price:a,imgs:(t||[]).map(t=>t.url).slice(0,3)};this.ctx.data.extraData=i}},fetchComponentsList(t){var{goodsBaseInfo:e,platform:s,env:a}=t,i=r.default.getGlobal("GOODS_BIZ_COMPONENTS");if(i instanceof Promise)return i.then(t=>(r.default.setGlobal("GOODS_BIZ_COMPONENTS",null),t));var o={alias:e.alias,isFastBuy:n()(e,"fastbuyFeature.isFastBuy",void 0),platform:s,danger:Number(a.isDangerous),bizName:"itemDetail",queryKeys:"alias,platform",stage:100,teeEnv:r.default.getEnv()};return Object(d.requestUseCdn)({path:"/wscdeco/biz-component/list.json",data:o,withCredentials:!0})},initGoodsDetail(){var{goodsBaseInfo:t,platform:e,env:s,shopBaseInfo:a}=this;a.kdtId&&t.alias&&void 0!==s.platform&&this.fetchComponentsList({goodsBaseInfo:t,platform:e,env:s}).then(e=>{var{components:s=[]}=e;if(s.length>0){var a,i=s.map(e=>(e.key=String(Math.random()).slice(0,6)+"-"+e.type,e.risk_type=1,e.risk_alias=t.alias,e));getApp().globalData.featurePageConfig={alias:t.alias,componentsFormatConfig:{logo:this.shopBaseInfo.logo,soldOutGoodsFlag:null==(a=this.shopConfig)?void 0:a.soldOutGoodsFlag},shopMetaInfo:this.shopMetaInfo,themeColors:this.themeColors},this.ctx.data.featureAlias=t.alias,this.ctx.data.featureComponents=i,this.featureComponents=i}}).catch(t=>{})},onCellClick(t){var{path:e,query:s}=t.link;this.ctx.dmc.navigate(e,s)},onShowcaseBuy(t){var{detail:e}=t,{alias:s,id:i}=e;this.ctx.event.emit("featureSku:show",Object(a.a)({},e,{alias:s,goodsId:i,containerStyle:"padding-bottom: "+r.default.style.useTpx(40)}))}},ud:!0};e.default=r.default.component(p)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/rt/GoodsDetail.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GReB",Object.assign({},require("~/v.js").modules,{GReB:function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({name:"detail-title",ud:!0})}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/detail-title/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KwPP",Object.assign({},require("~/v.js").modules,{KwPP:function(e,t,a){a.r(t);var i={name:"haitao-notification",props:{isHaitao:Boolean,haitaoDesc:{type:Object,default:()=>{}}},ud:!0},o=a("9ZMt");t.default=o.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/haitao-notification/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8XsW",Object.assign({},require("~/v.js").modules,{"8XsW":function(e,t,r){r.r(t);var o={name:"haitao-notification",props:{shopName:String,goodsPriceIntro:{type:Object,default:()=>({})}},ud:!0},a=r("9ZMt");t.default=a.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-detail-block-local/widgets/price-intro/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("123w",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"123w":function(e,t,r){r.r(t);var a=r("9ZMt"),u=r("MLLI"),i=r("aOlM"),l=r("46RF"),{windowWidth:n,screenWidth:s}=Object(u.b)()||{},o="web"===a.default.getEnv()?n:s,d=o-l.a-16,h={props:{danmakuSource:{type:Array,default:()=>[]},isFullScreen:{type:Boolean,default:!1}},data(){var e,t=!(null==(e=this.danmakuSource)||!e.length);return{x:d,y:t?130:45}},methods:{setXY:Object(i.a)(function(e){var{x:t,y:r,source:a}=e;if(a){var u=t;t<0?u=0:t>d&&(u=d),this.x=u,this.y=r}},50),handleChange(e){this.setXY((null==e?void 0:e.detail)||{})},handleTouchend(){var e=setTimeout(()=>{if(this.x===d||0===this.x)return clearTimeout(e),void(e=null);var t=Math.floor(o/2),r=l.a/2;this.x>t-r?this.x=d:this.x=0,clearTimeout(e),e=null},100)}}};t.default=a.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/components/movable/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ewIm",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"d/TA":function(e,o,t){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=function(e){return /^((?:(?:https?|ftp):|)\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,}))\.?)(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(e)};o.default=i,e.exports=o.default},ewIm:function(e,o,t){t.r(o);var i=t("Fcif"),s=t("9ZMt"),a=t("MLLI"),n=t("YeA1"),u=t("4ofq"),r=t("GaIL"),d=(t("rekS"),{props:{cloudConfig:{type:Object,default:()=>({})}},data:()=>({themeCSS:"",navTop:"0px",isClose:!1,hasLiving:!1,isInSupportScene:!1,isFullScreen:!1,isCls:!1,showGoodsPromotion:!1,explainVideo:{},goodsBaseInfo:{},goodsPriceInfo:{},umpCouponList:[],topCouponLabelList:[],goodsActivity:{},currentActivity:{},pageFeature:{},shopConfig:{},bigButtons:[],danmakuSource:[],supportSkuDirectOrder:!1}),computed:{isShowBlock(){var e,o=!this.isClose&&!this.hasLiving&&this.isInSupportScene&&Boolean(null==(e=this.shopConfig)?void 0:e.showExplainVideo)&&Object.keys(this.explainVideo||{}).length;return o&&r.a.windowView(),o},controlsStyle(){var e="background: none;";return this.isFullScreen&&!this.isCls||(e+="display: none"),e}},created(){Object(n.b)(this,["themeCSS","goodsPriceInfo","umpCouponList","goodsActivity","currentActivity","pageFeature","shopConfig","bigButtons","danmakuSource","topCouponLabelList","showGoodsPromotion","hasLiving","supportSkuDirectOrder"]),Object(n.b)(this,{goodsBaseInfo:e=>{var{explainVideo:o={}}=e||{};null!=o&&o.videoId&&(this.explainVideo=o,this.goodsBaseInfo=e)}}),Object(n.d)(this,{goodsSetupReady:()=>{this.navTop=this.getNavTop(),this.isInSupportScene=this.checkIsInSupportScene()}})},methods:{checkIsInSupportScene(){var e,o;return!(null!=(e=this.ctx)&&null!=(o=e.lambdas)&&null!=o.checkIsWxvideoLive&&o.checkIsWxvideoLive((null==this?void 0:this.$getPageQuery())||{}))},isStop(){var e,o;return 0===(null==(e=this.$refs)||null==(o=e.goodsVideo)?void 0:o.status)},isPlaying(){var e,o;return 1===(null==(e=this.$refs)||null==(o=e.goodsVideo)?void 0:o.status)},getNavTop(){var{statusBarHeight:e}=Object(a.b)(),o="web"===s.default.getEnv()?0:44;return s.default.style.useTpx(o+e)},handleCloseBlock(){this.isClose=!0,r.a.windowClose()},autoPlayVideo(){this.$nextTick(()=>{var e,o;this.isPlaying()||null==(e=this.$refs)||null==(o=e.goodsVideo)||o.play()})},onVideoReady(){this.isFullScreen||this.autoPlayVideo()},handleContentClick(){var e,o;r.a.windowClick();var t=this.$getPageQuery();Object(n.a)().dmc.navigate("Share",Object(i.a)({},t,{currentTime:Math.floor(null==(e=this.$refs)||null==(o=e.goodsVideo)?void 0:o.currentTime),alias:this.goodsBaseInfo.alias,shareFrom:u.d.EXPLAIN_VIDEO}))}},ud:!0});o.default=s.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-goods-explain-video-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Gl9M",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Gl9M:function(t,e,a){a.r(e);var i=a("YeA1"),o=a("Tewj"),s=a("Ix7h"),h=a("fChk"),r=!1,c=[{name:"商品",selector:"imageBlock"},{name:"评价",selector:"goodsReviewBlock"},{name:"详情",selector:"goodsDetailBlock"},{name:"推荐",selector:"recommendBlock"}],l={data:()=>({pid:"nav-bar"+Math.random(),themeVars:"",shopConfig:{},isFastBuy:!1,activeIndex:0,opacityVal:0,mainColor:"",topNavHeight:0,navItemTopList:[],navTabList:[]}),computed:{showTopNavBar(){return!this.isFastBuy&&this.opacityVal>0}},watch:{opacityVal(t){1===t?this.setNavBarHeight(40):this.setNavBarHeight(0)}},created(){Object(i.b)(this,["themeVars","topNavHeight"]),Object(i.b)(this,{shopConfig:t=>{this.shopConfig=t,this.getNavTabList()}})},mounted(){this.pageScrollFn=Object(s.a)(this.handleScroll.bind(this),100),o.default.on("onPageScroll",this.pageScrollFn,this)},destroyed(){o.default.off("onPageScroll",this.pageScrollFn)},methods:{getNavTabList(){var{showCustomerReviews:t,showRecommendGoods:e}=this.shopConfig||{},a=c.filter(a=>!("goodsReviewBlock"===a.selector&&!t)&&!("recommendBlock"===a.selector&&!e));this.ctx.process.invokePipe("setNavTabList",a).then(t=>{a=t,this.navTabList=a})},setNavBarHeight(t){this.ctx.data.navBarHeight=t},handleScroll(t){var{scrollTop:e}=t,a=e;if(this.handleNavOpacity(a),this.getNavItemTop(a),!r){var i=this.activeIndex;this.navItemTopList.forEach((t,e)=>{t-a<5&&(i=e)}),i!==this.activeIndex&&(this.activeIndex=i)}},getNavItemTop(t){this.ctx.process.invokePipe("getNavItemTop").then(e=>{this.navItemTopList=this.navTabList.map(a=>e[a.selector]+t-40-this.topNavHeight)})},handleNavOpacity(t){var e=0;t>=0&&t<=100?e=t/100:t>100&&(e=1),this.opacityVal!==e&&(this.opacityVal=e,o.default.trigger("onNavOpacityChange",e))},goAnchor(t){r=!0;var e=this.navItemTopList[t.index];Object(h.a)({scrollTop:e,duration:0}).finally(()=>{setTimeout(()=>{r=!1},50)})}},ud:!0},n=a("9ZMt");e.default=n.default.component(l)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-nav-bar-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3xdo",Object.assign({},require("~/v.js").modules,{"3xdo":function(e,o,t){t.r(o);var r={name:"FollowPopup",props:{themeVars:String,shopBaseInfo:Object,shopMpInfo:Object,goodsBaseInfo:Object,routeData:Object},methods:{dmcJump(e){this.$emit("dmc-jump",e)}},ud:!0},s=t("9ZMt");o.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w6Tp",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{w6Tp:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("icCW"),r=a("Tewj"),i=a("w2Y9"),l=a.n(i),d=a("9ZMt"),c=a("ONqW"),n=a("TlkG"),h=a("AGZf"),p=a("KEq0"),u=a.n(p),b=u()("public_files/c7d5f0e64256b67aab4d6d2afd48e388.png","small"),f=u()("public_files/62bd95aac1baa548f2406ced713d2228.png","middle"),m={name:"WeappFollow",props:{themeVars:String,shopBaseInfo:Object,shopMpInfo:Object,goodsBaseInfo:Object,route:Object},data:()=>({shopData:{},show:!1,weixinTempQrData:{},title:"成为店铺粉丝",subTitle:"还能了解最新优惠信息",btnText:"成为粉丝",messagePath:"",messageImg:f,newRiseFollower:!1,webViewUrl:"",followParams:{},extraData:{}}),computed:{fromWeappOrder(){var e,t;return(null==(e=this.extraData)?void 0:e.bizCode)===n.a.forceRiseFollower&&(null==(t=this.extraData)?void 0:t.fromOrder)&&"weapp"===d.default.getEnv()},popOverlayStyle(){return this.fromWeappOrder?"background-color: rgba(0, 0, 0, 1);":""}},created(){var e=this;r.default.on("popupContainer:follow:show",function(t){var a;void 0===t&&(t={});var{route:r,query:i}=e.route,{extraData:d={}}=t;e.extraData=d,e.setPopupInfo(d);var h=l.a.add(r,i);h=h.slice(1),e.followParams=Object(o.a)({bizSubCode:0,channel:1,kdtId:null==(a=e.shopBaseInfo)?void 0:a.kdtId,targetUrl:h},d,{feature:i||{}}),Object(s.c)(e.followParams).then(t=>{t?(e.webViewUrl=t,e.show=!0,e.newRiseFollower=!0,Object(c.a)().log({et:"display",ei:"enterpage",en:"浏览页面",params:{component:"zhangfen",biz_type:Object(n.c)(d)}})):e.handleCustomServiceMessage(Object(o.a)({},d,{feature:i}))}).catch(()=>{e.handleCustomServiceMessage(Object(o.a)({},d,{feature:i}))})})},destroyed(){r.default.off("popupContainer:follow:show")},methods:{closePopup(){this.fromWeappOrder&&this.$emit("dmc-jump",{type:"back"}),this.handleReport(1),this.show=!1},handleCustomServiceMessage(e){this.qrcode?this.getMessagePath():Object(s.d)(Object(o.a)({bizSubCode:0},e,{feature:JSON.stringify(e.feature)})).then(e=>{this.qrcode=e,this.getMessagePath()}).catch(e=>{this.qrcode="",Object(h.a)("店铺二维码获取失败，请稍后重试")})},getMessagePath(){var e,t={yz_live_code_link:l.a.add("https://h5.youzan.com/wscump/weapp-follow",{kdtId:null==(e=this.shopBaseInfo)?void 0:e.kdtId,qrCodeUrl:this.qrcode||""}),yz_live_code_image:b,yz_live_code_desc:"关注公众号",yz_live_code_title:"关注公众号"},a=l.a.add("/pages/home/dashboard/index",t);this.messagePath=a,this.show=!0,this.newRiseFollower=!1},onClick(){this.handleReport(2),this.newRiseFollower&&(Object(c.a)().log({et:"click",ei:"click",en:"成为粉丝按钮点击",params:{component:"zhangfen",biz_type:Object(n.c)(this.extraData)}}),this.$emit("dmc-jump",{type:"navigate",page:this.webViewUrl}))},handleReport(e){Object(s.b)(Object(o.a)({},this.followParams,{followWay:e}))},setPopupInfo(e){var{title:t,subTitle:a,btnText:o}=Object(n.d)(e);this.title=t,this.subTitle=a,this.btnText=o}},ud:!0};t.default=d.default.component(m)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cg+w",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{OQwS:function(t,e,o){o.d(e,"a",function(){return h});o("hisu"),o("yBJb");var i=o("ONqW");var n=function(){},s=function(t){for(var e=0;e<t.length;e++){var o;if(o=t[e].dataset.viewlog)try{Object(i.a)().log(JSON.parse(o))}catch(t){}}},r=function(t){return Array.isArray(t)||(t=[t]),t.filter(function(t){return t.intersectionRatio>0})},a=function(t){return function(e){e=r(e),t(e)}},c=function(t){var e=[];return function(o){o=(o=r(o)).filter(function(t){var o;return!(o=t.dataset.viewlog)||!e.includes(o)&&(e.push(o),!0)}),t(o)}},u=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return e.cache?c(function(e){s(e),t(e)}):a(function(e){s(e),t(e)})},d={thresholds:[0],observeAll:!0,cache:!0},h=function(t,e){var o;e=Object.assign({},d,e);var i=(o=t.createIntersectionObserver(e)).observe;return o.observe=function(t){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n;return i.call(o,t,u(s,{cache:e.cache}))},o}},"cg+w":function(t,e,o){o.r(e);var i=o("9ZMt"),n=o("Tewj"),s=o("ZLeZ"),r=o("OQwS"),a=o("OK7I"),c=o.n(a),u=o("PKOW"),d=o("n7Ns"),h={name:"goods-makeup-order",props:{kdtId:[String,Number],goodsBaseInfo:Object,themeVars:String,marketing:Object,offlineId:Number,ctxObj:Object},data:()=>({showPopup:!1,comboList:[],isGoodsScanActivity:!1}),watch:{marketing:{handler:function(t){this.handleCheckActivity(t)},immediate:!0}},created(){this.counter=new d.a,this.randomString=c()(8),this.addCounter=this.counter.provide.bind(this.counter),this.minusCounter=this.counter.consume.bind(this.counter),n.default.on("popupContainer:addCartCompleted",this.handleAfterAddCart),n.default.on("popupContainer:makeup:sku:show",this.addCounter),n.default.on("popupContainer:sku:hide-after",this.minusCounter)},destroyed(){var t;n.default.off("popupContainer:addCartCompleted",this.handleAfterAddCart),n.default.off("popupContainer:makeup:sku:show",this.addCounter),n.default.off("popupContainer:sku:hide-after",this.minusCounter),null==(t=this.intersection)||t.disconnect()},methods:{onPopupClose(){this.$emit("log",{et:"click",ei:"show_pop_close",en:"凑单弹窗关闭",params:{combo_num:this.comboList.length,component:"addcart_discounts"}}),this.handleClose()},handleClose(){this.showPopup=!1},handleAfterClose(){var t,e;this.counter.clear(),this.comboList=[],null==(t=this.intersection)||t.disconnect(),this.$refs.comboWrap&&(null==(e=this.$refs.comboWrap[0])||e.scrollTo(0,0))},handleCheckActivity(t){var e=(null==t?void 0:t.activities)||[];this.isGoodsScanActivity=!!e.find(t=>"goodsScan"===t.type)},getTimeoutPromise:()=>new Promise(t=>{setTimeout(t,1e3)}),handleAfterAddCart(t){if(t.success&&!this.isGoodsScanActivity){var e=[Object(s.b)(this.goodsBaseInfo.id,t.skuId,this.randomString,this.offlineId),new Promise(t=>{setTimeout(t,1e3)})];Promise.all(e).then(t=>{var[e]=t;if(this.counter.isEmpty()){var{comboList:o}=e;null!=o&&o.length&&(this.showPopup=!0,this.comboList=e.comboList,setTimeout(()=>{this.intersection=Object(r.a)(this,{thresholds:[1]}).relativeTo(".combo-list-wrap").observe(".mo-combo-list >>> .J-viewlog")},300))}})}},goToCart(){Object(u.f)({pageType:u.b.CART}),this.showPopup=!1},handleGoCartClick(){this.goToCart(),this.$emit("log",{et:"click",ei:"goto_addcart",en:"去购物车（弹窗上）",params:{combo_num:this.comboList.length,component:"addcart_discounts"}})}},ud:!0};e.default=i.default.component(h)},hisu:function(t,e,o){function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}o.d(e,"a",function(){return i})}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2bAh",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"2bAh":function(t,e,o){o.r(e);var s=o("Fcif"),i=o("lCVF"),r=o.n(i),a=o("ZLeZ"),d=o("ZSrH"),c=o("AGZf"),h={name:"combo-item",props:{combo:{type:Object},index:{type:Number},kdtId:{type:Number,default:()=>0},ctx:{type:Object},offlineId:{type:Number}},data:()=>({goodsItems:[],sumPromotionTotalPrice:"",originPrice:"",totalDecrease:"",submitting:!1}),computed:{justAddGoods(){return this.goodsItems[0]},comboGoodsList(){return this.goodsItems.slice(1)},sumPromotionTotalPriceFmt(){return r()(this.sumPromotionTotalPrice)},originPriceFmt(){return r()(this.originPrice)},totalDecreaseFmt(){return r()(this.totalDecrease)},totalNum(){return this.totalGoods.length},totalGoods(){return[...this.inCartGoods,...this.checkedGoods]},checkedGoods(){return this.goodsItems.filter(t=>t.isChecked)},inCartGoods(){return this.goodsItems.filter(t=>t.isAddToShoppingCart)},addCartDisabled(){return this.goodsItems.every(t=>"boolean"!=typeof t.isChecked||!1===t.isChecked)}},created(){this.initViewData()},methods:{discountedPreviewLog(t){this.ctx.logger.log({et:"view",ei:"show_offerlabel",en:"已优惠标签曝光",params:{discounted_price:t,goods_num:this.combo.itemInfoList.length,name:this.combo.comboTitleText,sort:this.index,component:"addcart_discounts"}})},initViewData(){var{itemInfoList:t=[],sumPromotionTotalPrice:e,originPrice:o,totalDecrease:s}=this.combo;this.goodsItems=t,this.sumPromotionTotalPrice=e,this.originPrice=o,this.totalDecrease=s},handleCheckedChange(t){var e=this.goodsItems.findIndex(e=>e.skuId===t.skuId);if(!(e<0)){this.submitting=!0,this.goodsItems[e].isChecked=!this.goodsItems[e].isChecked;var o=Object(d.c)([...this.checkedGoods,...this.inCartGoods]);Object(a.d)(o,this.offlineId).then(t=>{var{sumPromotionTotalPrice:e,originPrice:o,totalDecrease:i,itemInfoList:r}=t;i&&!this.totalDecrease&&this.discountedPreviewLog(i),this.sumPromotionTotalPrice=e,this.originPrice=o,this.totalDecrease=i,this.goodsItems=this.goodsItems.map(t=>{var e=r.find(e=>e.itemId===t.itemId);return e?Object(s.a)({},t,{promotionTotalPrice:e.promotionTotalPrice}):t}),this.submitting=!1}).catch(t=>{this.submitting=!1,!t.notoast&&Object(c.a)(t.msg||t.message),this.goodsItems[e].isChecked=!this.goodsItems[e].isChecked})}},handleGoCart(){this.ctx.logger.log(this.combo.goCartClickLog);var t=this.handleSelectedGoods();Promise.all(t).then(()=>{this.$emit("go-to-cart")}).catch(t=>{!t.notoast&&Object(c.a)(t.msg||t.message)})},handleAddCart(){if(this.addCartlogger(),!this.addCartDisabled&&!this.submitting){this.submitting=!0;var t=[this.handleFetchBatchAddCart(),...this.handleSelectedGoods()];Promise.all(t).then(t=>{var[e]=t,o=e.filter(t=>t.success).length;if(!o)return Object(c.a)("加购失败，请选择其他套餐"),void(this.submitting=!1);Object(c.a)("成功添加"+o+"件商品到购物车，即将进入购物车结算"),setTimeout(()=>{this.submitting=!1,this.$emit("go-to-cart")},1e3)}).catch(t=>{this.submitting=!1,!t.notoast&&Object(c.a)(t.msg||t.message)})}},handleFetchBatchAddCart(){return Object(a.a)(Object(d.a)(this.checkedGoods,this.kdtId))},handleSelectedGoods(){return this.inCartGoods.map(t=>Object(a.c)(Object(d.b)(t,this.kdtId)).catch(()=>!0))},hanldePopupClose(){this.$emit("popup-close")},addCartlogger(){try{var t=this.combo.addCartClickLog;if(!t)return;t.params.purchased_goodslist=this.checkedGoods.map(t=>t.itemId),t.params.purchased_goods_num=this.inCartGoods.length,this.ctx.logger.log(t)}catch(t){}}},ud:!0},n=o("9ZMt");e.default=n.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/ComboItem.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QgyC",Object.assign({},require("~/v.js").modules,{QgyC:function(o,e,t){t.r(e);var s=t("lCVF"),i=t.n(s),c=t("YeA1"),g={name:"goods-item",props:{goods:{type:Object,default:()=>({})},ctx:{type:Object}},computed:{iconName(){return this.goods.isChecked?"checked":"circle"},totalPrice(){return i()(this.goods.promotionTotalPrice)}},methods:{handleCheckboxTap(){this.goods.isChecked?this.ctx.logger.log(this.goods.unCheckedClickLog):this.ctx.logger.log(this.goods.checkedClickLog),this.$emit("change-checked",this.goods)},handleGoDetail(){var{bannerId:o="",alg:e="",alias:t}=this.goods;t&&(Object(c.a)().dmc.navigate("GoodsDetail",{alias:t,alg:e,banner_id:o}),this.goods.goodsClickLog&&this.ctx.logger.log(this.goods.goodsClickLog))}},ud:!0},d=t("9ZMt");e.default=d.default.component(g)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/goods-makeup-order/components/GoodsItem.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("y1QC",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{y1QC:function(e,t,i){i.r(t);var o=i("Fcif"),s=i("9ZMt"),a=i("US/N"),n=i("Tewj"),h=i("tS13"),d=i("gBZH"),r=i("/zym"),c=i("ddKh"),u={name:"LiveCoupon",props:{goodsBaseInfo:Object},data:()=>({isWechatLive:!1,show:!1,time:0,formattedTime:"",detail:Object(o.a)({},c.a),liveIconData:{goaway:void 0,bottom:c.b},timer:null}),watch:{goodsBaseInfo:{handler(){var{scene:e}=s.default.getAppOptions();e===c.e&&this.fetchSendCoupon()},immediate:!0}},created(){},destroyed(){this.clearTimer(),n.default.off("popupContainer:update-nav-pos")},methods:{fetchSendCoupon(){this.goodsBaseInfo.id&&Object(a.default)({method:"POST",path:"/wscgoods/weapp/sendCoupon.json?alias="+this.goodsBaseInfo.alias,data:{goodsId:this.goodsBaseInfo.id}}).then(e=>{this.show=!0;var{value:t,validEndTime:i,isNewSend:o,useThresholdCopywriting:s}=e;this.time=i-Date.now(),this.time>0&&(this.isWechatLive=!0,this.detail={value:""+Object(r.a)(t,2,!0),miniValue:Object(r.c)(t),isNewSend:o,useThresholdCopywriting:s},this.initIconPosition(),this.setTimer())}).catch(e=>{})},initIconPosition(){n.default.on("popupContainer:update-nav-pos",e=>{"livecoupon"===e.type&&(this.liveIconData=e)}),this.$emit("update-icon",{type:"livecoupon",priority:80,height:48,canGoaway:!0})},setTimer(){this.clearTimer(),this.timer=setTimeout(()=>{this.closePopup(),this.clearTimer()},5e3)},clearTimer(){this.timer&&clearTimeout(this.timer)},showPopup(){this.show=!0},closePopup(){this.show=!1},onCountDownChange(e){var{countDownTime:t}=e,{hours:i=0,minutes:o=0,seconds:s=0}=t||{},a=0==+i?"mm:ss":"HH:mm:ss";this.formattedTime=Object(r.b)(a,t),0===i&&0===o&&0===s&&(this.isWechatLive=!1)},showSku(){n.default.trigger("popupContainer:sku:show",{name:"act-buy",activityName:"goods",btnActive:h.a.OPEN_SKU,skuScene:h.b.BUY,accountUnionScene:d.a.NORMAL_BUY}),this.closePopup()}},ud:!0};t.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SpgZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{SpgZ:function(e,t,a){a.r(t);var o=a("Fcif"),u=a("9ZMt"),i=a("ddKh"),r={name:i.c,props:{show:{type:Boolean,value:!1},detail:{type:Object,value:Object(o.a)({},i.a)},time:{type:Number,value:0},formattedTime:{type:String,value:""},liveIconData:{type:Object,default:{bottom:i.b,goaway:void 0}}},data:()=>({bottom:i.b}),watch:{liveIconData(e,t){void 0!==e.goaway&&!1!==e.goaway||(this.bottom=u.default.style.useTpx(e.bottom))}},methods:{showPopup(){this.$emit("showPopup")}},ud:!0};t.default=u.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-icon/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("t68S",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{t68S:function(e,t,o){o.r(t);var s=o("Fcif"),u=o("ddKh"),a={name:u.d,props:{show:{type:Boolean,value:!1},detail:{type:Object,value:Object(s.a)({},u.a)},time:{type:Number,value:0},formattedTime:{type:String,value:""}},data:()=>({showComp:!1}),watch:{show(e){e&&(this.showComp=!0)}},methods:{closePopup(){this.$emit("closePopup")},onCountDownChange(e){this.$emit("countDownChange",{countDownTime:e})},showSku(){this.$emit("showSku")}},ud:!0},i=o("9ZMt");t.default=i.default.component(a)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/live-coupon/components/live-coupon-popup/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("J9pA",Object.assign({},require("~/v.js").modules,{J9pA:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),c=s("US/N"),n=s("Tewj"),r=s("MLLI"),o=s("AGZf"),u=s("tS13"),d=s("F6OL"),b=s("lgMb"),p=(i.default.getEnv(),20001);var h={name:"PopWxSubscription",props:{kdtId:Number,themeVars:String,goodsMetaInfo:Object,goodsBaseInfo:Object,goodsActivity:Object,umpActivity:Object,serverStatus:Object,staticConfig:Object},data:()=>({templateIdList:null,showTips:!1,imgUrl:"",subscribeScene:"",btnData:{}}),computed:{isProductLaunch(){var e="weapp"===i.default.getEnv(),t=Object.keys(this.umpActivity);return e&&t.some(e=>"productLaunch"===e)}},created(){n.default.on("popupContainer:subscribe:show",e=>{this.btnData=e,this.handleBtnClick(e)})},destroyed(){n.default.off("popupContainer:subscribe:show")},methods:{getTemplateIdList(e){var t=this;return Object(c.default)({path:"/wscump/common/get-template.json",data:{scene:e}}).then(function(e){void 0===e&&(e={}),t.templateIdList=e.templateIdList||[]})},handleBtnClick(e){var{subscribeSceneV2:t,subscribeStatus:s}=e;t&&(s?this.handleNotify(t):e.disabled||(this.templateIdList?this.subscriptionMessage(t):this.getTemplateIdList(t).then(()=>{this.subscriptionMessage(t)}).catch(()=>{})))},handleNotify(e){switch(e){case u.d.SALE_REMINDER:Object(o.a)({message:"开售前会发送小程序订阅消息提醒你",position:"bottom"});break;case u.d.STOCK_REMINDER:Object(o.a)({message:"商家已收到补货提醒，补货后通知你",position:"bottom"});}},subscriptionMessage(e){var t=this.templateIdList||[];if(t instanceof Array&&t.length>=2){var{system:s,version:a}=Object(r.b)(),n=s.indexOf("Android")>-1&&Object(d.compareVersions)(a,"7.0.6")>=0,u=s.indexOf("IOS")>-1&&Object(d.compareVersions)(a,"7.0.5")>=0;n||u||(t=new Array(t[0]))}t instanceof Array&&t.length>0&&i.default.$native.canIUse("requestSubscribeMessage")?(i.default.$native.getSetting({withSubscriptions:!0,success:e=>{var{subscriptionsSetting:s}=e,a=!1;s.itemSettings?t.forEach(e=>{s.itemSettings[e]||(a=!0)}):a=!0,a&&(this.showTips=!0)}}),i.default.$native.requestSubscribeMessage({tmplIds:t,success:t=>{var s=!1;JSON.stringify(t).indexOf("accept")>-1?(this.subscribeCallback(e),s=!0):JSON.stringify(t).indexOf("reject")>-1&&o.a.fail("请在小程序设置中允许订阅消息"),this.handleWxSubscribeSuccess({subscribeScene:e,success:s})},fail:s=>{var a,i="订阅微信通知失败";s.errMsg&&s.errMsg.indexOf("switched off")>-1?i="请在小程序设置中允许订阅消息":(null==s?void 0:s.errCode)===p&&(a=t,Object(c.default)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:a}})),o.a.fail(i),this.handleWxSubscribeFail({subscribeScene:e,err:s})},complete:()=>{this.closeTips()}})):this.handleWxSubscribeFail({subscribeScene:e})},handleWxSubscribeSuccess(e){switch(e.subscribeScene){case u.d.SALE_REMINDER:this.$refs.saleReminderPopup.handleSaleReminderSuccess({success:e.success,btnData:this.btnData});break;case u.d.STOCK_REMINDER:this.$refs.stockReminderPopup.handleStockReminderSuccess({success:e.success,btnData:this.btnData});break;case"groupOn":case"lottery":n.default.trigger("popupContainer:sku:show",Object(a.a)({},this.btnData,{btnActive:"openSku",subscribeSceneV2:""}));break;case"helpcut":case"umpSeckillBookRemind":n.default.trigger("popupContainer:submit:act",this.btnData);}},handleWxSubscribeFail(e){switch(void 0===e&&(e={}),e.subscribeScene){case u.d.SALE_REMINDER:this.$refs.saleReminderPopup.handleSaleReminderFail(e.err);break;case u.d.STOCK_REMINDER:this.$refs.stockReminderPopup.handleStockReminderFail(e.err);break;case"groupOn":case"lottery":n.default.trigger("popupContainer:sku:show",Object(a.a)({},this.btnData,{btnActive:"openSku",subscribeSceneV2:""}));break;case"helpcut":case"umpSeckillBookRemind":n.default.trigger("popupContainer:submit:act",this.btnData);}},subscribeCallback(e){Object(c.default)({path:"/wscump/common/subscription-callback.json",data:{scene:e,templateIdList:this.templateIdList},withCredentials:!0})},closeTips(){this.showTips=!1},productLaunchReservation(){var{productLaunch:e}=this.umpActivity,{id:t}=this.goodsBaseInfo,{activityAlias:s,activityId:a}=e;Object(c.requestV2)({method:"POST",path:"/wscgoods/activity-api/product-launch/reservation.json",data:{goodsId:t,alias:s}}).then(()=>{this.$emit("dmc-jump",{type:"navigate",page:"ProductLaunch",options:{kdtId:this.kdtId,title:"新品发售",activityId:a}})}).catch(e=>{Object(b.b)(e,{message:"新品发售预约失败，请稍后重试"})})},handleSaleReminderSuccess(e){this.isProductLaunch&&this.productLaunchReservation(),n.default.trigger("popupContainer:sale-reminder:success",e)},handleStockReminderSuccess(e){var{skuId:t,status:s}=e,i=Object(a.a)({},this.goodsMetaInfo.stockRemindStatus);t?i[t]=s:i.hasRemindSpuStock=s,this.$emit("stock-reminder-success",{goodsMetaInfo:Object(a.a)({},this.goodsMetaInfo,{stockRemindStatus:i})})},handleHideSku(){n.default.trigger("popupContainer:sku:hide")}},ud:!0};t.default=i.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NBOV",Object.assign({},require("~/v.js").modules,{NBOV:function(e,s,t){t.r(s);var i=t("US/N"),a=t("AGZf"),r=t("q29p"),o=t.n(r),d=t("lgMb"),m={props:{saleReminder:Object},data:()=>({isShow:!1,startTime:""}),methods:{closeSaleReminderPopup(){this.isShow=!1},handleSaleReminderSuccess(e){var{success:s,btnData:t}=e,{itemId:r,startSoldTime:m}=t;this.startTime=o()(m,"YYYY-MM-DD HH:mm:ss"),s?Object(i.requestV2)({path:"/wscgoods/addSaleReminder.json",data:{itemId:r},method:"POST",withCredentials:!0}).then(()=>{Object(a.a)({message:"开售前会发送小程序订阅消息提醒你",position:"bottom"}),this.$emit("sale-reminder-success",{status:s})}).catch(e=>{Object(d.b)(e,{message:"开售提醒订阅失败，请稍后重试"})}):this.isShow=!0},handleSaleReminderFail(e){e&&e.errMsg&&e.errMsg.indexOf("switched off")>-1?this.isShow=!0:Object(a.a)({message:"订阅开售提醒失败",position:"bottom"})}},ud:!0},n=t("9ZMt");s.default=n.default.component(m)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/sale-reminder-popup.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YTHZ",Object.assign({},require("~/v.js").modules,{YTHZ:function(e,s,t){t.r(s);var o=t("US/N"),i=t("AGZf"),a=t("lgMb"),d={props:{stockReminder:Object},data:()=>({isShow:!1}),methods:{closeStockReminderPopup(){this.isShow=!1},handleStockReminderSuccess(e){var{success:s,btnData:t}=e,{itemId:d,skuData:c={}}=t,r={itemId:d||c.goodsId,remindTypeEnum:"ITEM_STOCK_REMIND"};if(t.skuData){var{selectedSkuComb:{skuId:m}}=c;r.skuId=m}s?Object(o.requestV2)({path:"/wscgoods/addStockLackReminder.json",data:r,method:"POST",withCredentials:!0}).then(()=>{Object(i.a)({message:"商家已收到补货提醒，补货后会通知你",position:"bottom"}),this.$emit("stock-reminder-success",{status:s,skuId:r.skuId})}).catch(e=>{Object(a.b)(e,{message:"补货提醒订阅失败，请稍后重试"})}):(this.$emit("hide-sku"),Object(i.a)({message:"补货提醒订阅失败，请稍后重试",position:"bottom"}))},handleStockReminderFail(e){e&&e.errMsg&&e.errMsg.indexOf("switched off")>-1?this.isShow=!0:Object(i.a)({message:"补货提醒订阅失败，请稍后重试",position:"bottom"})}},ud:!0},c=t("9ZMt");s.default=c.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/wx-subscription/components/stock-reminder-popup.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oBJM",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{oBJM:function(e,t,o){o.r(t);var s=o("YeA1"),a=o("ol0k"),i=o("Tewj"),n=o("+UkH"),r=o("2bgu"),p={props:{showMakeupOrder:{type:Boolean,default:!0},showGoodsShowcase:{type:Boolean,default:!0},showVisitGift:{type:Boolean,default:!0},showGoodsWish:{type:Boolean,default:!0}},data(){return{hasGoodsShowcase:!1,routeData:{},pageReady:!1,themeVars:"",loggerObj:{logger:this.ctx.logger},kdtId:"",alias:"",goodsBaseInfo:{},marketing:{},offlineId:0,buyerId:0,shopMpInfo:{},shopBaseInfo:{},goodsMetaInfo:{},goodsActivity:{},umpActivity:{},serverStatus:{},staticConfig:{},pageFeature:{},multistore:{},shopMetaInfo:{},currentActivity:{},getUserInfo:()=>({}),explainVideoFullScreen:!1,openGoodsMakeupOrder:!1}},created(){this.init();var{route:e,getQuery:t}=this.ctx.env;this.routeData={route:e,query:t()},this.getUserInfo=this.ctx.lambdas.getUserInfo,Object(s.b)(this,["kdtId","alias","goodsBaseInfo","themeVars","marketing","offlineId","shopBaseInfo","shopMpInfo","goodsMetaInfo","goodsActivity","umpActivity","serverStatus","staticConfig","pageFeature","multistore","shopMetaInfo","buyerId","hasGoodsShowcase","currentActivity","explainVideoFullScreen"]),Object(s.b)(this,{shopConfig:e=>{var{openGoodsMakeupOrder:t=1}=e;this.openGoodsMakeupOrder=!!t}}),Object(s.d)(this,{goodsSetupReady:()=>{this.pageReady=!0},addCartCompleted:e=>i.default.trigger("popupContainer:addCartCompleted",e),"sku:show":()=>i.default.trigger("popupContainer:makeup:sku:show"),"sku:hide-after":()=>i.default.trigger("popupContainer:sku:hide-after"),"follow:show":e=>i.default.trigger("popupContainer:follow:show",e),"subscribe:show":e=>i.default.trigger("popupContainer:subscribe:show",e),"floating:nav:update:position":e=>i.default.trigger("popupContainer:update-nav-pos",e),"btn:click":e=>i.default.trigger("popupContainer:nav-btn-click",e),"sku:submit":e=>i.default.trigger("popupContainer:sku:submit",e),"goods:showcase":e=>i.default.trigger("popupContainer:goods:showcase",e),"question:show":e=>i.default.trigger("popupContainer:question:show",e),"wecomBenefit:show":e=>i.default.trigger("popupContainer:wecomBenefit:show",e),"helpcutErr:show":e=>i.default.trigger("popupContainer:helpcutErr:show",e),"qrcode:show":e=>i.default.trigger("popupContainer:qrcode:show",e)}),i.default.on("popupContainer:sku:show",e=>{this.ctx.event.emit("sku:show",e)}),i.default.on("popupContainer:sku:hide",()=>{this.ctx.event.emit("sku:hide")}),i.default.on("popupContainer:sku:show:to-submit",e=>{this.ctx.event.emit("sku:show:to-submit",e)}),i.default.on("popupContainer:submit:act",e=>{this.ctx.event.emit("submit:act",e)}),i.default.on("popupContainer:sale-reminder:success",e=>{this.ctx.event.emit("saleReminderSuccess",e)}),this.ctx.process.define("checkShowFollow",a.a)},destroyed(){i.default.off("popupContainer:sku:show"),i.default.off("popupContainer:sku:hide"),i.default.off("popupContainer:submit:act"),i.default.off("popupContainer:sale-reminder:success"),i.default.off("popupContainer:wish:change"),i.default.off("popupContainer:sku:show:to-submit"),i.default.off("popupContainer:stateChange")},methods:{init(){var e=Object(n.a)({openPop:e=>{"VISIT_GIFT"!==e?this.ctx.event.emit(e+":open"):i.default.trigger("popupContainer:visit-gift:open")}});Object(s.d)(this,{stateChange:t=>{e.handleStateChange(t)}}),i.default.on("popupContainer:stateChange",t=>{e.handleStateChange(t)});var t=this.ctx.data.rootKdtId||this.ctx.data.kdtId;r.a.init({kdtId:t,wxOpenTagList:["wx-open-subscribe"],force:!0})},doLog(e){this.ctx.logger.log(e)},dmcJump(e){var{type:t,page:o,options:s,extra:a}=e;this.ctx.dmc[t](o,s,a)},handleReminderSuccess(e){var{goodsMetaInfo:t}=e;this.ctx.data.goodsMetaInfo=t},updateIcon(e){this.ctx.process.invoke("createOrUpdateIndependentIcon",e)},updateGoodsWish(e){this.ctx.event.emit("wish:change",e)},openFloatGoods(e){var{open:t}=e;this.ctx.data.openFloatGoods=t},handleWechatSubscribeMessagePush(e){this.ctx.process.invoke("requestWechatSubscribeMessagePush",e)}}},u=o("9ZMt");t.default=u.default.component(p)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LJPc",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{LJPc:function(e,t,s){s.r(t);var o=s("Tewj"),a=s("pg5i"),i={name:"HelpCut",props:{goodsBaseInfo:Object},data:()=>({show:!1,questionData:null,errMsg:"发起砍价失败，请重试",list:[]}),computed:{itemClass(){var e=this.list.length;return e>2?"goods-item-multi":["goods-item-single","goods-item-double"][e-1]||""}},created(){o.default.on("popupContainer:helpcutErr:show",e=>{this.getData(),this.errMsg=e.errMsg,this.show=!0})},destroyed(){o.default.off("popupContainer:helpcutErr:show")},methods:{onClose(){this.show=!1},getData(){var e;Object(a.a)({pageSize:3,scene:"wsc~helpcut~rec",extraParam:{goodsIds:[null==(e=this.goodsBaseInfo)?void 0:e.id]}}).then(e=>{this.show=!0,this.list=e}).catch(()=>{})},goodsClick(e){if(e.alias){var t=(null==e?void 0:e.algId)||"",{alias:s}=e;this.$emit("dmc-jump",{type:"navigate",page:"GoodsDetail",options:{alias:s,alg:t,shopAutoEnter:1}})}},enterShop(){this.$emit("dmc-jump",{type:"switchTab",page:"Home"})}},ud:!0},r=s("9ZMt");t.default=r.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/helpcut/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("p2Br",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{p2Br:function(e,o,t){t.r(o);var r=t("zf/e"),a=t("Tewj"),n=t("NHEX"),s=t.n(n),p=t("lgMb"),i={name:"LaunchReservationQrcode",props:{themeVars:String,shopBaseInfo:Object,shopMpInfo:Object},data:()=>({shopData:{},show:!1,weixinTempQrData:{},popupTitle:"预约抢购通知"}),created(){var e=this;a.default.on("popupContainer:qrcode:show",function(o){void 0===o&&(o={});var{title:t,content:a}=o;if(t&&(e.popupTitle=t),e.weixinTempQrData.qrcodeUrl)e.show=!0;else{var{kdtId:n}=e.shopBaseInfo,i=s()(e.shopMpInfo,"id",0);Object(r.a)({kdtId:n,mpId:i,channel:"goods",content:a||{}}).then(function(o){void 0===o&&(o={}),e.weixinTempQrData=o,o.qrcodeUrl&&(e.show=!0)}).catch(e=>{Object(p.b)(e,{message:"店铺二维码获取失败，请稍后重试"})})}})},destroyed(){a.default.off("popupContainer:qrcode:show")},methods:{hidePopUpMore(){this.show=!1}},ud:!0},d=t("9ZMt");o.default=d.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/launch-reservation-qrcode/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("drQE",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{drQE:function(t,e,s){s.r(e);var a=s("Fcif"),i=s("9ZMt"),o=s("AGZf"),r=s("Tewj"),n=s("lgMb"),u=s("T5YU"),d={name:"UmpQuestion",props:{kdtId:Number,currentActivity:Object,alias:String},data:()=>({radio:null,show:!1,questionData:null}),computed:{},created(){r.default.on("popupContainer:question:show",t=>{var{questionId:e}=t;Object(u.b)(e).then(t=>{this.questionData=t,this.show=!0}).catch(t=>{Object(n.b)(t,{message:"预约问题获取失败，请稍后重试"})})})},destroyed(){r.default.off("popupContainer:question:show")},methods:{onChange(t){this.radio=t},onClose(){this.show=!1},submitAnswer(){var{answerKey:t}=this.questionData;t===this.radio?this.bookSeckill():Object(o.a)("哎呀，答案不对哦")},bookSeckill(){var{activityId:t}=this.currentActivity,e=this.$getPageQuery(),s="weapp"===i.default.getEnv();Object(u.a)({kdtId:this.kdtId,seckillId:t,pushWay:s?2:1}).then(()=>{this.$emit("dmc-jump",{type:"navigate",page:"GoodsDetail",options:Object(a.a)({alias:this.alias},e)})}).catch(t=>{Object(n.b)(t,{message:"秒杀预约失败，请稍后重试"})})}},ud:!0};e.default=i.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/question/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wMFC",Object.assign({},require("~/v.js").modules,{U1kS:function(e,t,r){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});var u=a(r("9ZMt"));t.default={methods:{_t_hn_(e){u.default.navigate({url:e.currentTarget.dataset.href,type:"navigateTo"})}}}},wMFC:function(e,t,r){r.r(t);var a=r("U1kS"),u={props:{detail:Object},ud:!0,mixins:[r.n(a).a]},i=r("9ZMt");t.default=i.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/error-info/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Tnhz",Object.assign({},require("~/v.js").modules,{Tnhz:function(e,t,o){o.r(t);var r={props:{show:Boolean,typeRule:String,shopName:String,shopMetaInfo:Object,kdtId:Number},data:()=>({curShopName:""}),computed:{},mounted(){var e=this.shopMetaInfo;this.curShopName=e.shopName},methods:{hideRule(){this.$emit("hide-rule")}},ud:!0},s=o("9ZMt");t.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/visit-gift/visit-gift/components/rule-pop/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aGMk",Object.assign({},require("~/v.js").modules,{aGMk:function(e,t,a){a.r(t);var o={name:"WecomStaffPopup",props:{qrCodeUrl:String,nested:Boolean},data:()=>({qrcodeWarnImg:"https://b.yzcdn.cn/v2/image/wap/cannot_follow@2x.png"}),methods:{handleClose(){this.$emit("close")}},ud:!0},r=a("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/WecomStaffPopup.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("iMvh",Object.assign({},require("~/v.js").modules,{iMvh:function(e,o,n){n.r(o);var t=n("Tewj"),r={name:"WecomBenefit",data:()=>({wecomFriendsInfo:null}),computed:{show(){return!!this.wecomFriendsInfo}},created(){t.default.on("popupContainer:wecomBenefit:show",e=>{this.wecomFriendsInfo=e})},destroyed(){t.default.off("popupContainer:wecomBenefit:show")},methods:{handleClose(){this.wecomFriendsInfo=null}},ud:!0},i=n("9ZMt");o.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/ump/wecom-benefit/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Oaf5",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{MDIA:function(e,t){},Oaf5:function(e,t,s){s.r(t);var a=s("9ZMt"),i=s("ONqW"),r=s("MDIA"),c=s.n(r),u=s("WwLc"),o=s("FyhB"),n=s("mXrz"),d=s("YeA1"),l={props:{disabled:Boolean,coupon:Object,kdtId:Number,customClass:String,source:Number},data:()=>({subscribeQuery:n.b}),computed:{itemFontSize(){return"font-size: "+this.coupon.size+"px"},couponItemDisabled(){return this.disabled?"coupon-item-disabled":""}},methods:{subscribeMessage(){this.$emit("subscribe-message",this.handleUse)},handleUse(){var{fetchId:e,activityTypeGroup:t}=this.coupon,s="card";t===u.h.CARD.KEY&&(s=u.h.CARD.VALUE),t===u.h.CODE.KEY&&(s=u.h.CODE.VALUE),Object(i.a)().log({et:"click",ei:"coupon_visit_click",en:"进店有礼优惠券点击",params:{coupon_id:e}}),Object(o.a)({couponId:e,groupType:s,kdtId:this.kdtId}).then(e=>{var{weappUrl:t,isSwitchTab:s,qqUrl:i,h5Url:r,aliappUrl:c}=e,u=t;this.$emit("close"),"qq"===a.default.getEnv()?u=i:"web"===a.default.getEnv()?u=r:"ant"===a.default.getEnv()&&(u=c);var{dmc:o}=Object(d.a)();return s?o.switchTab(u):o.navigate(u)}).catch(e=>{var{msg:t}=e;c()(t)})}},ud:!0};t.default=a.default.component(l)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lRFg",Object.assign({},require("~/v.js").modules,{lRFg:function(e,s,t){t.r(s);var i=t("ONqW"),o={props:{detail:Object,source:Number},computed:{couponListClass(){return"visit-coupon-list-"+this.detail.showType}},created(){Object(i.a)().log({et:"view",ei:"coupon_visit_view",en:"进店有礼优惠券曝光",params:{coupon_id:this.detail.fetchedCoupons.map(e=>e.id).join(",")}})},methods:{onClose(){this.$emit("close")},subscribeMessage(e){this.$emit("subscribe-message",e)}},ud:!0},r=t("9ZMt");s.default=r.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponList.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3pKi",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"3pKi":function(e,s,r){r.r(s);var i=r("mXrz"),t={props:{show:Boolean,detail:Object,source:Number},data:()=>({subscribeQuery:i.b}),computed:{headImg(){return"background-image: url("+this.detail.imageUrl+")"},isNeedSubscribe(){var e,s;return!(null==(e=this.detail)||null==(s=e.fetchedCoupons)||!s.length)}},methods:{onClose(){var e=this;this.subscribeMessage(()=>{e.$emit("close")})},subscribeMessage(e){this.$emit("subscribe-message",e)},showRule(){this.$emit("show-rule",!0)}},ud:!0},u=r("9ZMt");s.default=u.default.component(t)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/GiftPop.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5O57",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"5O57":function(e,t,s){s.r(t);var i=s("Tewj"),o=s("APWh"),n=s("WwLc"),r={name:"UmpVisitGift",props:{kdtId:Number,getUserInfo:Function},data:()=>({yourTurn:!1,skip:!1}),computed:{isShow(){return this.yourTurn}},watch:{kdtId:{immediate:!0,handler(e){Object(o.a)(e).then(e=>{this.shopMetaInfo=e,i.default.trigger("popupContainer:stateChange",{name:"VISIT_GIFT",state:"READY",skip:!1})})}}},created(){i.default.on("popupContainer:visit-gift:open",()=>{this.yourTurn=!0})},destroyed(){i.default.off("popupContainer:visit-gift:open")},methods:{handleClose(){i.default.trigger("popupContainer:stateChange",{name:"VISIT_GIFT",state:"CLOSE"})},subscribeMessage(e){this.$emit("wechat-subscribe-message-push",{scene:"coupon_notice_scene",subscribePage:n.k[2],subscribeType:"进店有礼",authorizationType:"coupon",windowType:"good_visit_gift",zIndex:10010,options:{next:e,onComplete:e}})}},ud:!0},a=s("9ZMt");t.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/UmpVisitGift.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("raxG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{raxG:function(t,i,e){e.r(i);var s=e("WwLc"),o=e("mXrz"),r=e("FyhB"),h={props:{source:Number,kdtId:Number,shopMetaInfo:Object,getUserInfo:Function},data:()=>({authTypeList:["mobile"],showGiftPop:!1,showUserAuth:!1,ruleVisible:!1,detail:{},bottom:null}),watch:{kdtId(){this.joinVisitGift()},bottom(){return this.bottom?"bottom: "+this.bottom+"px":""}},created(){var t;null==(t=this.getUserInfo)||t.call(this).then(t=>{t.userId&&this.joinVisitGift()})},methods:{joinVisitGift(t){void 0===t&&(t=!1);var{source:i,kdtId:e}=this;e&&Object(r.b)(i).then(t=>{var i=Object(o.a)(t,e,null);this.showGiftPop=!0,this.detail=i}).catch(i=>{var{code:r}=i;if(t||r===s.f.ASYNC_SEND){var h=Object(o.a)({},e,r);return this.showGiftPop=!0,void(this.detail=h)}this.$emit("close-pop")})},closeVisitGift(){this.showGiftPop=!1,setTimeout(()=>{this.$emit("close-pop")},200)},showRule(){this.ruleVisible=!0},hideRule(){this.ruleVisible=!1},handleLogin(){this.showUserAuth=!1,this.joinVisitGift(!0)},subscribeMessage(t){this.$emit("subscribe-message",t)}},ud:!0},u=e("9ZMt");i.default=u.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/VisitGift.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fTAx",Object.assign({},require("~/v.js").modules,{fTAx:function(t,e,i){i.r(e);var r=i("MLLI"),{windowWidth:a}=Object(r.b)(),h={props:{imageList:{type:Array,default:()=>[]}},data(){var t=this.getSwipeWidth();return{height:this.getSwipeHeight(t,this.imageList),pid:"timeline-image-swipe-"+10*Math.random()}},methods:{getSwipeWidth(){var t=a;return Math.min(t,540)},getSwipeHeight(t,e){var i=3/4,r=e[0]||{};return r.height&&r.width&&(i=r.height/r.width),i=Math.min(2,i),i=Math.max(.4,i),Math.floor(t*i)}}},d=i("9ZMt");e.default=d.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/components/image-block/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g3ip",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{g3ip:function(s,o,t){t.r(o);var e=t("Fcif"),i=t("+I+c"),a=t("US/N"),r=t("KEq0"),h=t.n(r),n=t("Nvad"),p=t("ovI7"),d=t("D77s"),c=t("/rCb"),l=["url"],u={data:()=>({title:"",price:"",originPrice:"",postageText:"",goodsBaseInfo:{},shopInfo:{},shopConfig:{},imageList:[]}),computed:{existsTags(){return this.showOldShopBadge||this.shopBrandTag||this.shopOfficialTag},showOldShopBadge(){var{shopOperateDurationTagSwitch:s=0,shopOperateDurationYears:o=0}=this.shopConfig;return o>0&&1==+s},shopBrandTag(){var{brandCertType:s=0}=this.shopConfig,{FLAGSHIP:o,EXCLUSIVE:t,BOUTIQUE:e,SHOPPING:i,CHAIN:a}=c.a;return-1!==[o,t,e,i,a].indexOf(s)},shopOfficialTag(){var{principalCertType:s=0}=this.shopConfig;return 2===s||5===s},goodsStockOpt(){var{goodsBaseInfo:s,shopConfig:o={},postageText:t=""}=this,{soldNum:e,isOutlink:i}=s,a=Object(d.b)({shopConfig:o,soldNum:e});return{soldNum:e,isOutlink:i,showSoldNum:a,showBlock:!(i||!t&&!a),soldNumText:Object(d.a)(e)}}},created(){var s=this;this.ctx.env.getQueryAsync().then(function(o){void 0===o&&(o={});var{alias:t,goodsAlias:e}=o;s.init(t||e)})},methods:{init(s){Object(a.default)({path:"/wscgoods/weapp/detail.json",data:{alias:s,withSeckillError:!0}}).then(s=>{this.processGoodsData(s)}).catch(()=>{})},processGoodsData(s){var o,t;void 0===s&&(s={});var{goodsData:a={}}=s,{goods:r={},skuInfo:d,shop:c={},shopConfig:u={}}=a,{pictures:g=[],title:f}=r,O=Object(p.a)(d),{showPrice:v}=Object(n.a)(O);this.title=f,this.shopInfo=c,this.price=v,this.goodsBaseInfo=r,this.shopConfig=u,this.postageText=(null==a||null==(o=a.delivery)||null==(t=o.postage)?void 0:t.desc)||"",this.imageList=g.map(s=>{var{url:o}=s,t=Object(i.a)(s,l);return Object(e.a)({},t,{url:h()(o,"!750x0.jpg")})})}},ud:!0},g=t("9ZMt");o.default=g.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-timeline-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PM87",Object.assign({},require("~/v.js").modules,{PM87:function(e,o,t){t.r(o);var s=t("YeA1"),r={props:{customClass:String,customStyle:String,notUseDialog:Boolean},data:()=>({pay:{},shop:{},showList:!1,themeColors:{},themeCSS:""}),created(){Object(s.b)(this,["pay","shop","themeColors","themeCSS"])},computed:{value(){var e,o=(null==(e=this.pay)?void 0:e.orderPromotions)||[],t=o.reduce((e,o)=>e+o.decrease,0);return t?"-￥ "+(t/100).toFixed(2):o.map(e=>e.name).slice(0,3).join("，")},orderPromotions(){var e;return(null==(e=this.pay)?void 0:e.orderPromotions)||[]}},methods:{onClose(){this.showList=!1},onClick(){this.$emit("showActivityList"),this.showList=!0}},ud:!0},i=t("9ZMt");o.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pv4P",Object.assign({},require("~/v.js").modules,{pv4P:function(e,t,r){r.r(t);var i=r("Fcif"),s={props:{show:Boolean,activities:{type:Array,default:()=>[]},customStyle:String,overlayStyle:String,themeColors:{type:Object,default:()=>({})}},computed:{formattedActs(){return(this.activities||[]).map(e=>Object(i.a)({},e,{priceText:this.price(e.decrease)}))},decreaseTotal(){var e=(this.activities||[]).reduce(function(e,t){return e+t.decrease},0);return this.price(e)}},methods:{onClose(){this.$emit("close")},price:e=>(e/=100).toFixed(2)},ud:!0},c=r("9ZMt");t.default=c.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rauQ2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{rauQ2:function(o,e,t){t.r(e);var s=t("YeA1"),n=t("87Y/"),u=t.n(n),r={props:{customClass:String,customTitle:String,customTitleWidth:String,useCustomTitleSlot:Boolean},data:()=>({couponModel:{},oldChosenCoupon:null,order:{newCouponProcess:!1},goods:{},display:{},themeColors:{}}),computed:{title(){return this.useCustomTitleSlot?"":this.customTitle||"优惠券"},titleWidth(){return this.useCustomTitleSlot?"":this.customTitleWidth||(this.chosenCoupons.length>1?"150px":"75px")},allCoupons(){return this.couponModel.availableCoupons||[]},chosenCoupon(){return this.couponModel.chosenCoupon||{}},chosenCoupons(){var{length:o}=Object.keys(this.chosenCoupon);return this.couponModel.chosenCoupons||o&&[this.chosenCoupon]||[]},isRecommendedCoupons(){return this.couponModel.isRecommendedCoupons},newCouponValue(){var o=this.chosenCoupons.reduce((o,e)=>{var t,s;return o+(null!=(t=null!=(s=e.value)?s:e.denominations)?t:0)},0);return this.toYuan(o)},oldCouponValue(){return this.toYuan(this.chosenCoupon.denominations||this.chosenCoupon.value)},newCouponProcess(){return this.order.newCouponProcess||!1},hasGoods(){var o,e;return null==(o=this.goods)||null==(e=o.list)?void 0:e.length},isShow(){var o;return this.hasGoods&&!(null!=(o=this.display)&&o.forbidCoupon)},tagBackgroundColor(){return u()(this.themeColors.general,.2)}},created(){Object(s.b)(this,["couponModel","order","goods","display","themeColors"])},methods:{showCouponList(){this.ctx.event.emit("showCouponList")},toYuan:o=>(o/100).toFixed(2)},ud:!0},i=t("9ZMt");e.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Gpqv",Object.assign({},require("~/v.js").modules,{Gpqv:function(t,e,r){r.r(e);var o={props:{firstBtnText:{type:String,default:"不使用优惠券"},secondBtnText:{type:String,default:"确定"},themeColors:Object},methods:{onClear(){this.$emit("clear")},onClose(){this.$emit("close")}},computed:{clsFirst(){return"background-color: "+this.themeColors["vice-bg"]+"; color: "+this.themeColors["vice-text"]},clsLast(){return"background-color: "+this.themeColors["main-bg"]+"; color: "+this.themeColors["main-text"]}},ud:!0},s=r("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionButton.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QOt8",Object.assign({},require("~/v.js").modules,{QOt8:function(t,e,i){i.r(e);var o={props:{show:{type:Boolean,default:!1},title:String,showClose:Boolean,scroll:{type:Boolean,default:!0},closeOnConfirm:{type:Boolean,default:!0},useBottomSlot:Boolean,buttonText:String,themeColors:Object,customStyle:String,overlayStyle:String},data:()=>({initialShow:!1,string:""}),watch:{show(t){t?(!this.initialShow&&(this.initialShow=!0),this.displayTimer&&clearTimeout(this.displayTimer)):this.displayTimer=setTimeout(()=>{this.initialShow=!1},600)}},methods:{onClose(){this.$emit("close")},onConfirm(){this.$emit("confirm")}},ud:!0},s=i("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("goSz",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{goSz:function(o,n,r){r.r(n);var e=r("1QBI"),t={props:{coupon:Object,chosenCoupons:Array,disabled:Boolean,currency:{type:String,default:"¥"},color:String,priceColor:String},computed:{chosen(){var o;return!(null==(o=this.chosenCoupons)||!o.find(o=>o.id===this.coupon.id))},canChosenCouponsOverlying(){return this.chosenCoupons.some(o=>o.canOverlying)},getChosenStatus(){var o;return!(null==(o=this.chosenCoupons)||!o.find(o=>o.id===this.coupon.id))},cornerTag(){var{length:o}=this.chosenCoupons;return this.canChosenCouponsOverlying&&o<3&&this.coupon.canOverlying&&!this.chosen?"可叠加":""},extraDescription(){return!this.canChosenCouponsOverlying||this.coupon.canOverlying||this.chosen?"":"此券暂不可和已勾选的券叠加"},validPeriod(){var o,{coupon:n}=this;return n?(null==(o=n.extraInfo)?void 0:o.validPeriodCopywriting)||Object(e.a)(n.startAt)+" - "+Object(e.a)(n.endAt):""},cls(){return"color: "+(this.priceColor||this.color)},overlayingTagStyle(){return"color: "+this.color+"; border-color: "+this.color}},methods:{onClick(){this.$emit("onChange",this.coupon.id)}},ud:!0},i=r("9ZMt");n.default=i.default.component(t)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/coupon-item/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XtsQ",Object.assign({},require("~/v.js").modules,{XtsQ:function(e,t,n){n.r(t);var s={mixins:[n("KrsW").b.externalClassesMixin(["custom-class","list-class"])],props:{closeButtonText:String,inputPlaceholder:{type:String,default:"请输入优惠码"},enabledTitle:{type:String,default:"可用"},disabledTitle:{type:String,default:"不可用"},exchangeButtonText:{type:String,default:"兑换"},exchangeMinLength:{type:Number,default:1},chosenCoupons:{type:Array,default:[]},canCouponOverlying:{type:Boolean,default:!1},isRecommendedCoupons:{type:String,default:"recommend"},coupons:{type:Array,default:[]},disabledCoupons:{type:Array,default:[]},showExchangeBar:{type:Boolean,default:!0},showCloseButton:{type:Boolean,default:!0},showCount:{type:Boolean,default:!0},currency:{type:String,default:"¥"},emptyImage:{type:String,default:"https://img01.yzcdn.cn/vant/coupon-empty.png"},themeColor:String,themeColors:{type:Object,default:()=>({})},isInCouponOverWhitelist:Boolean},data:()=>({currentCode:"",exchangeButtonDisabled:!1,isValid:!1}),computed:{totalDiscount(){return(this.chosenCoupons.reduce((e,t)=>e+t.value,0)/100).toFixed(2)},enabledTitleStr(){var e=this.showCount?"("+this.coupons.length+")":"";return this.enabledTitle+e},tabListCls(){var e=[this.listClass,"t-coupon-list__list"];return this.showCloseButton&&e.push("t-coupon-list__list--with-bottom"),e},isExchangeButtonDisabled(){return this.exchangeButtonLoading||!this.isValid},chosenCouponsTips(){var{length:e}=this.chosenCoupons;return"recommend"===this.isRecommendedCoupons?"已选中最佳优惠券"+e+"张":"你已选中"+e+"张"}},watch:{code(e,t){this.currentCode=e,this.setIsValid()}},methods:{inInputCode(e){void 0===e&&(e={}),this.currentCode=e.value,this.setIsValid()},setIsValid(){var{currentCode:e}=this;this.isValid=!!e&&e.length>=this.exchangeMinLength},onClickExchangeButton(){this.isExchangeButtonDisabled||(this.$emit("exchange",this.currentCode),this.code||(this.currentCode=""))},onClickCloseBtn(){this.onChangeCoupon(-1)},onChangeCoupon(e){this.$emit("change",e)},onInputClear(){this.code="",this.currentCode="",this.setIsValid()},onTabResize(){this.$refs.tabs&&this.$refs.tabs.resize()},onClickRecommend(){this.onChangeCoupon()}},ud:!0},o=n("9ZMt");t.default=o.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/list-container/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0Zbf",Object.assign({},require("~/v.js").modules,{"0Zbf":function(o,e,n){n.r(e);var s=n("AGZf"),t=n("YeA1"),i=n("taYb"),h={props:{customStyle:String,buttonStyle:String,overlayStyle:String},data:()=>({show:!1,couponModel:{},exchangeButtonText:"兑换",exchanging:!1,themeColors:{},lastCouponList:[],isInCouponOverWhitelist:!1}),computed:{chosenCoupon(){return this.couponModel.chosenCoupon||{}},chosenCoupons(){var{length:o}=Object.keys(this.chosenCoupon);return this.couponModel.chosenCoupons||o&&[this.chosenCoupon]||[]},isRecommendedCoupons(){var o;return null!=(o=this.couponModel.isRecommendedCoupons)?o:"recommend"},availableCoupons(){return this.couponModel.availableCoupons||[]},unavailableCoupons(){return this.couponModel.unavailableCoupons||[]},chosenCouponIndex(){return this.chosenCoupon.id||this.couponModel.chosenId}},watch:{show(){this.tabResize()}},created(){Object(t.b)(this,["couponModel","themeColors","isInCouponOverWhitelist"]),Object(t.d)(this,{showCouponList:()=>{this.show=!0}})},methods:{onClose(){this.show=!1,this.handleMetuxToast(),this.$emit("close")},onChange(o){this.ctx.process.invoke("setCouponChosenIdProcess",o),this.lastCouponList=this.couponModel.availableCoupons||[]},exchangeCoupon(o){var[e]=this.ctx.process.invoke("exchangeCouponPromise",o);e.then(o=>{var e=i.a.toCamelCase(o);this.availableCoupons.some(o=>o.id===e.id)?Object(s.a)("该优惠码你已经拥有，已为你自动选中～"):(this.ctx.process.invoke("addCouponProcess",e),Object(s.a)("兑换成功")),this.couponModel.chosenId!==e.id&&(this.lastCouponList=this.couponModel.availableCoupons||[],this.ctx.process.invoke("setCouponChosenIdProcess",e.id)),this.finishExchange()}).catch(o=>{Object(s.a)(o.msg||"兑换失败"),this.finishExchange()})},onExchange(o){this.exchanging||(this.exchanging=!0,this.exchangeButtonText="验证中...",this.exchangeCoupon(o))},finishExchange(){this.exchanging=!1,this.exchangeButtonText="兑换",this.$refs.couponContainer.onInputClear()},onClear(){this.onChange(-1),this.onClose()},tabResize(){var o,e;null!=(o=this.$refs)&&null!=(e=o.couponContainer)&&e.onTabResize&&setTimeout(()=>{this.$refs.couponContainer.onTabResize()},100)},handleMetuxToast(){var o=this.lastCouponList.find(o=>o.id===this.chosenCouponIndex);if(o){var{metuxPromotions:e=[]}=o;e.length>0&&(Object(s.a)("该优惠券与部分活动不可叠加使用"),o.metuxPromotions=[])}}},ud:!0},a=n("9ZMt");e.default=a.default.component(h)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RVU5",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{RVU5:function(e,t,i){i.r(t);var s=i("Fcif"),o=i("YeA1"),r=i("ONqW"),a=i("B9AD"),h=i("5kq5"),d={data:()=>({goodsBaseInfo:{},shopConfig:{},navBarHeight:0,tradeRecords:[],customStyle:"",topNavHeight:0,visible:!0,staticConfig:{}}),computed:{alias(){var e;return null==(e=this.goodsBaseInfo)?void 0:e.alias},itemId(){var e;return null==(e=this.goodsBaseInfo)?void 0:e.id},goodsTradeMarqueeConfig(){return this.shopConfig.goodsTradeMarquee||{}},showMarquee(){return!!this.alias&&1==+this.goodsTradeMarqueeConfig.show&&this.visible},showItemViewCount:()=>!1,fixedTop(){return(this.navBarHeight?this.navBarHeight+8:40)+this.topNavHeight+"px"}},watch:{showMarquee(e){e?this.tradeRecords.length>0?this.start():this.getTradeRecords():this.stop()},tradeRecords(e){e.length>0&&this.start()}},created(){this.logger=Object(r.a)(),Object(o.b)(this,["goodsBaseInfo","shopConfig","navBarHeight","topNavHeight","staticConfig"]),Object(o.d)(this,{"trade-carousel:toggle":e=>{this.visible=!!e}})},destroyed(){this.stop()},methods:{getTradeRecords(){var e=[Object(h.b)(this.alias).catch(()=>[])];this.showItemViewCount&&e.push(Object(h.a)(this.itemId).catch(()=>0)),Promise.all(e).then(e=>{var[t,i=0]=e,o=(null==t?void 0:t.slice(0))||[];if(i>0){var r={content:"有 "+i+" 人正在浏览此商品",avatar:"",recordType:"view",count:i},h=o.length<=1?o.length:2;o.splice(h,0,r),this.$_viewRecordIndex=h}this.tradeRecords=o.map(e=>{var t;return Object(s.a)({},e,{show:!1,avatar:null!=(t=e.avatar)?t:Object(a.a)(this.staticConfig.tradeCarousel)})})})},start(){var e=(t,i,s)=>{var o=t===i-1?0:t+1,r=this.tradeRecords[t];this.move(r,s,()=>{0!==o||void 0===this.$_viewRecordIndex?e(o,i):setTimeout(()=>{this.tradeRecords.splice(this.$_viewRecordIndex,1),this.$_viewRecordIndex=void 0,this.tradeRecords.length>0&&e(o,this.tradeRecords.length)},300)})};e(0,this.tradeRecords.length,!0)},stop(){clearTimeout(this.tid),this.tid=null},move(e,t,i){var s=t?1e3:2e3;this.timeoutPromise(this.moveIn.bind(this,e),s).then(()=>this.timeoutPromise(this.moveOut.bind(this,e),2e3)).then(()=>{i()})},timeoutPromise(e,t){return new Promise(i=>{clearTimeout(this.tid),this.tid=setTimeout(()=>{e(),i()},t)})},moveIn(e){e.show=!0,"view"===e.recordType&&(this.$_isViewShown||(this.$_isViewShown=!0,this.logger.log({en:"浏览人数-曝光",ei:"item_view_count_view",et:"view",pt:"g",params:{count:e.count,goodsId:this.itemId}})))},moveOut(e){e.show=!1},handleBeforeEnter(){this.customStyle=""},handleLeave(){this.customStyle="transform: translate3d(0, -100%, 0)"}},ud:!0},n=i("9ZMt");t.default=n.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-goods-trade-carousel-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.js';	define("packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vsx5",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{Vsx5:function(t,s,e){e.r(s);var o=e("Fcif"),i=e("D74h"),a=e("YeA1"),h=e("5uB3"),n={name:"im-layer",data:()=>({popupVisble:!1,lastMsgContent:"",allowPopUp:!1,topLayoutTimer:null,conversationId:"",shopBaseInfo:{},offset:0,lastOffset:null,popupStyle:"",topNavHeight:0,showComp:!1}),created(){Object(a.b)(this,["shopBaseInfo","topNavHeight"])},mounted(){this.getSocketToken().then(t=>{var s=this.ctx.process.invoke("getImSocketIns")[0];s&&t&&h.a.getIns({authData:{token:t,endpoint:"web",login_biz:"mmp"}},s.ws).ws.eventEmitter.on("message",this.onMessage)})},computed:{shopName(){return this.shopBaseInfo&&this.shopBaseInfo.name||"店铺消息"},shopAvtarStyle(){return this.shopBaseInfo?"background-image: url("+this.shopBaseInfo.logo+")":""},kdtId(){return this.shopBaseInfo?this.shopBaseInfo.kdtId:0}},methods:{getSocketToken(){return new Promise((t,s)=>{this.ctx.lambdas.login().then(s=>{t(null==s?void 0:s.sessionId)}).catch(()=>{s()})})},onMessage(t){var{msg:s,reqType:e}=t;e!==i.a.MESSAGE||s.is_self||this.showMsgTip(s)},showMsgTip(t){this.topLayoutTimer&&(clearTimeout(this.topLayoutTimer),this.topLayoutTimer=null),this.lastMsgContent=Object(i.b)(t),this.popupVisble=!0,this.showComp=!0,this.topLayoutTimer=setTimeout(()=>{this.closeTopPopup()},8e3)},closeTopPopup(){this.lastMsgContent="",this.popupVisble=!1,clearTimeout(this.topLayoutTimer),this.topLayoutTimer=null},onDragStatusChange(t){t&&this.topLayoutTimer?(clearTimeout(this.topLayoutTimer),this.topLayoutTimer=null):t||this.topLayoutTimer||(this.topLayoutTimer=setTimeout(()=>{this.closeTopPopup()},8e3))},sendMsg(t,s){void 0===t&&(t={}),h.a.getIns().send(Object(o.a)({conversation_id:this.conversationId},t),{type:s}).catch(t=>{})},onTouchStart(){this.onDragStatusChange(!0)},onTouchMove(t){var s,e=null==(s=t.touches[0])?void 0:s.clientY;if(e)if(this.lastOffset){var o=Math.round(e-this.lastOffset);Number.isNaN(o)||(this.offset+=o)}else this.lastOffset=e},onTouchEnd(){this.onDragStatusChange(!1),this.offset<-30?(this.offset=-122,this.closeTopPopup()):this.offset=this.topNavHeight,this.lastOffset=null}},watch:{offset(t){this.popupStyle=t?"transform:translateY("+t+"px)":""},popupVisble(t){t&&(this.offset=this.topNavHeight)}},ud:!0},p=e("9ZMt");s.default=p.default.component(n)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-im-im-layer-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UvQu",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{UvQu:function(e,t,r){r.r(t);var s=r("b+JF"),u=r("YeA1"),o="wss://im-mercury-ws.youzan.com/dkf",a={created(){var e=this;Object(u.e)(this,{getImSocketIns:function(t){return void 0===t&&(t={url:o,maxRetryAttempts:3,timeout:5e3,proto:[],mapRequestId:e=>e.reqId,mapResult:e=>0===e.status,socketProvider:s.b.WEAPP}),e.ws=new s.a(t),{ws:e.ws}}})},ud:!0},i=r("9ZMt");t.default=i.default.component(a)}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js';	define("packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QxjT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+Vbj":function(e,o,t){var n=t("jgJv"),s=t("lYsT"),i=t("PqlX"),a=n?n.isConcatSpreadable:void 0;e.exports=function(e){return i(e)||s(e)||!!(a&&e&&e[a])}},"0lBy":function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("4wEQ"),o),s(t("m8h5"),o),s(t("2bBs"),o)},"2bBs":function(e,o,t){o.__esModule=!0},"4wEQ":function(e,o,t){o.__esModule=!0},B4Jh:function(e,o,t){var n=t("fRAL"),s=Math.max;e.exports=function(e,o,t){return o=s(void 0===o?e.length-1:o,0),function(){for(var i=arguments,a=-1,r=s(i.length-o,0),c=Array(r);++a<r;)c[a]=i[o+a];a=-1;for(var u=Array(o+1);++a<o;)u[a]=i[a];return u[o]=t(c),n(e,this,u)}}},C5Gi:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("wH4f"),o),s(t("skK2"),o)},E2EE:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("FdfI"),o),s(t("C5Gi"),o)},FdfI:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("0lBy"),o),s(t("qt7L"),o),s(t("kUIa"),o)},IqJI:function(e,o,t){var n=t("gwRl"),s=t("+Vbj");e.exports=function e(o,t,i,a,r){var c=-1,u=o.length;for(i||(i=s),r||(r=[]);++c<u;){var l=o[c];t>0&&i(l)?t>1?e(l,t-1,i,a,r):n(r,l):a||(r[r.length]=l)}return r}},NmMy:function(e,o){e.exports=function(e,o){for(var t=-1,n=null==e?0:e.length,s=Array(n);++t<n;)s[t]=o(e[t],t,e);return s}},PqlX:function(e,o){var t=Array.isArray;e.exports=t},QxjT:function(e,o,t){t.r(o);var n=t("Fcif"),s=t("ONqW"),i=t("cS3X"),a=t("E2EE"),r=t("5ZYk"),c=t("3tyi"),u=t("2dXw"),l=t("aBxN"),d=t("Ix7h"),p=t("AGZf"),h=t("lgMb"),v=t("GFyo"),f=t("Sipi"),C=t("WKuG"),y=t.n(C),m={isInGray:!0,calcDowngrade:!1},g=24,x={data:()=>({bookKey:"",calcByBackendThrottle:"",fetchPromotionJSON:""}),created(){this.ctx.data.couponModel={chosenId:-1,chosenCoupon:{},availableCoupons:[],unavailableCoupons:[]},this.ctx.data.order={newCouponProcess:!1,seller:{}},this.ctx.data.goods={list:[]},this.ctx.data.display={plusBuyComponent:{}},this.ctx.data.plusBuy={exchangeGoodsList:[],selected:[]},this.ctx.data.postageModel={appType:0,lackValue:0,meet:!0,meetType:0,orderItemIds:0,promotionId:0,meetText:"",meetInfo:{},originLackValue:0,config:null},this.ctx.data.rewardModel=[],this.ctx.data.grouponModel=u.a,this.ctx.data.orderedChosenCoupons=[],this.ctx.data.isInitCoupon=!0,this.ctx.data.pay={},this.ctx.watch("prepareData",e=>{var o,t,n,s,i,a,r;this.bookKey=null==e||null==(o=e.orderCreation)||null==(t=o.source)?void 0:t.bookKey,this.ctx.data.isInitCoupon=null==(n=null==e?void 0:e.isInitCoupon)||n,this.ctx.data.pay=null==e||null==(s=e.tradeConfirmation)?void 0:s.orderPayment,this.ctx.data.order={newCouponProcess:null==(i=null==e||null==(a=e.orderCreation)?void 0:a.newCouponProcess)||i,seller:null==e||null==(r=e.orderCreation)?void 0:r.seller},this.clearStorage(),this.setCouponModel(e),this.setRewardModel(e),this.initPostageModel(e),Object(u.c)(this.ctx,e)}),this.ctx.watch("confirmData",e=>{var o;this.ctx.data.isInitCoupon=null==(o=e.isInitCoupon)||o,this.ctx.data.pay=e.tradeConfirmation.orderPayment,this.setCouponModel(e),this.setRewardModel(e),this.initPostageModel(e),Object(u.c)(this.ctx,e)}),this.ctx.watch("expressType",e=>{Object(u.b)(this.ctx,e)}),this.ctx.watch("state",e=>{var o,t,n,i,a,r,c,u;this.ctx.data.order={newCouponProcess:null==(o=null==e||null==(t=e.order)?void 0:t.newCouponProcess)||o,seller:null==e||null==(n=e.order)?void 0:n.seller},this.ctx.data.isInitCoupon=null==(i=e.isInitCoupon)||i,this.ctx.data.pay=null==e?void 0:e.pay,this.ctx.data.plusBuy=null==e?void 0:e.plusBuy,this.ctx.data.goods={list:(null==e||null==(a=e.goods)?void 0:a.list)||[]},this.ctx.data.display={plusBuyComponent:(null==e||null==(r=e.display)?void 0:r.plusBuyComponent)||{}};var l=((null==e||null==(c=e.goods)?void 0:c.list)||[]).map(e=>{var{activityId:o=0,activityAlias:t="",activityType:n=0}=e;return{activity_id:o,activity_alias:t,activity_type:n}}),d=((null==e||null==(u=e.pay)?void 0:u.orderPromotions)||[]).map(e=>{var{decrease:o=0,promotionType:t="",promotionTypeName:n=""}=e;return{decrease:o,promotion_type:t,promotion_type_name:n}});Object(s.a)().log({et:"view",ei:"trade_buy_activity_view",en:"下单商品活动曝光",params:{ump_params:l,promotions:d}}),this.ctx.data.isInCouponOverWhitelist=e.isInCouponOverWhitelist}),this.ctx.watch("couponModel",e=>{Object(s.a)().log({et:"view",ei:"trade_buy_coupon_view",en:"下单优惠券曝光",params:{coupon_id:e.chosenId}})}),this.ctx.process.define("setCouponChosenIdProcess",this.setCouponChosenIdProcess),this.ctx.process.define("addCouponProcess",this.addCouponProcess),this.ctx.process.define("handleExternalCoupon",this.handleExternalCoupon.bind(this)),this.ctx.process.define("exchangeCouponPromise",this.exchangeCouponPromise),this.ctx.process.define("switchPlusBuyGoodsProcess",this.switchPlusBuyGoodsProcess),this.ctx.process.define("fetchSkuData",i.a.fetchSkuData),this.ctx.process.define("switchGoods",this.switchGoods),this.ctx.process.define("addAllGoods",this.addAllGoods),this.ctx.process.define("calcPostage",this.calcPostageMeetInfo),this.ctx.process.define("resetPostageTool",this.resetPostageTool),this.ctx.process.define("savePostageTool",this.savePostageTool),this.ctx.process.define("fetchUmpPlusBuyProcess",this.fetchUmpPlusBuyProcess),this.ctx.event.listen("setGrouponIsChecked",e=>{Object(u.d)(this.ctx,e)}),this.ctx.process.define("getAddsOnePageDetail",i.a.getAddsOnePageDetail),this.calcByBackendThrottle=Object(d.a)(this.calcByBackend,1e3),this.ctx.watch("dataLoaded",e=>{e&&this.fetchUmpPlusBuyProcess()})},methods:{clearStorage(){Object(v.e)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS")},switchPlusBuyGoodsProcess(e){this.ctx.process.invoke("mutateState",o=>{var{selected:t=[]}=o.plusBuy,{supportMulti:n}=o.plusBuy,s=t.findIndex(o=>+e.goodsId==+o.goodsId);s<0?(n||(t=[]),t.push(e)):t.splice(s,1),o.plusBuy.selected=t})},switchPlusBuyAllGoods(e){this.ctx.process.invoke("mutateState",o=>{var{selected:t=[]}=o.plusBuy;t=e,o.plusBuy.selected=t})},async fetchUmpPlusBuyProcess(){var e,o,{state:t,expressType:s}=this.ctx.data;if(null!=t&&null!=(e=t.display)&&null!=(o=e.plusBuyComponent)&&o.showPlusBuyComponent){var a="self-fetch"===s;i.a.fetchPlusBuy(t,a).then(e=>{var o,s=(e.exchangeGoodsList||[]).filter(e=>{var o,n;return!(null!=t&&null!=(o=t.goods)&&null!=(n=o.unavailable)&&n.some(o=>+o.goodsId==+e.goodsId))}),i=((null==t||null==(o=t.plusBuy)?void 0:o.selected)||[]).filter(e=>s.some(o=>o.goodsId===e.goodsId&&(o.exchangeSkuList||[]).some(o=>o.skuId===e.skuId)));this.ctx.process.invoke("mutateState",o=>{o.plusBuy=Object(n.a)({},e,{exchangeGoodsList:s,selected:i})})})}},switchGoods(e){this.switchPlusBuyGoodsProcess(e);var[o]=this.ctx.process.invoke("fetchShow");o.catch(()=>{this.switchPlusBuyGoodsProcess(e)})},addAllGoods(e){this.switchPlusBuyAllGoods(e);var[o]=this.ctx.process.invoke("fetchShow");return o.catch(()=>(this.switchPlusBuyAllGoods([]),!1))},handleExternalCoupon(){var e,o,t,s,i,a=null==(e=this.ctx)||null==(o=e.data)?void 0:o.points,c=null==(t=this.ctx)||null==(s=t.data)||null==(i=s.couponModel)?void 0:i.chosenCoupon,{bookKey:u}=this;return 1===c.outer||a.externalPoint&&a.totalPoints?Object(r.b)({bookKey:u,chosenCoupon:c,points:a}).then(e=>{var{coupon:o,point:t}=e,s={couponId:(null==o?void 0:o.internalCouponId)||"",pointId:(null==t?void 0:t.externalPointId)||""};this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{externalId:s.couponId})}).catch(()=>Promise.resolve()):Promise.resolve(!0)},processPostageModel(e){var{lackValue:o=0,meetType:t,meet:s,originLackValue:i}=e,a=Object(l.b)(o,t,i),{value:r,label:c}=a;this.ctx.data.postageModel=Object(n.a)({},e,{meetInfo:a,meetText:s?"已包邮":"再买"+r+c+"包邮"})},getPostageConfig(e){var o=Object(n.a)({},m,{fail:!0}),{displayConfig:t={}}=e,{postageModel:s}=this.ctx.data,{config:a}=s,{promotionThresholds:r}=t;return a&&!a.fail?Promise.resolve(a):r?i.a.getPostageConfigList().catch(()=>o):Promise.resolve(o)},initPostageModel(e){var{displayConfig:o={}}=e,{promotionThresholds:t=[]}=o,s=(null==t?void 0:t[0])||{lackValue:0,meet:!0,meetType:1};this.getPostageConfig(e).then(e=>{this.processPostageModel(Object(n.a)({config:e},s,{originLackValue:s.lackValue}))})},calcByFrontend(e){var o=Object(l.a)(e,this.ctx.data.postageModel);this.processPostageModel(o),this.ctx.process.invoke("mutateState",o=>{o.postageTool.selected=e})},resetPostageTool(){this.ctx.process.invoke("mutateState",e=>{e.postageTool.selected={}})},savePostageTool(e){this.ctx.process.invoke("mutateState",o=>{var{order:t,postageTool:n}=o,s=t.items||[],a=Object.keys(n.selected);for(var r of s){var c=n.selected[r.skuId];if(c&&JSON.stringify(c.propertyIds||[])===JSON.stringify(r.propertyIds||[])&&!r.present&&r.activityType!==g){r.num+=c.num,c.itemMessage&&(r.itemMessage=c.itemMessage);var u=a.indexOf(r.skuId);a.splice(u,1)}}a.length>0?i.a.queryOrderPreparation({bookKey:this.bookKey}).then(e=>e.cacheItems).catch(()=>[]).then(t=>{a.forEach(e=>{var o=n.selected[e],i=t.find(o=>{var{skuId:t}=o;return Number(t)===Number(e)});i&&(o.extensions=i.extensions),s.push(o)}),o.postageTool.selected={},e()}):(o.postageTool.selected={},e())})},calcByBackend(e){var[o]=this.ctx.process.invoke("fetchPromotion",{skus:e}),t=Object.keys(e);o.then(o=>{if(this.fetchPromotionJSON===JSON.stringify(e)){var{displayConfig:s={},tradeConfirmation:i}=o,{orderItems:a,unavailableItems:r}=i,{promotionThresholds:c=[]}=s,u=(null==c?void 0:c[0])||{lackValue:0,meet:!0},l=a.map(o=>({quota:o.quotaNum,price:o.payPrice,quotaUsed:o.buyedNum,stockNum:o.stockNum,goodsId:o.goodsId,skuId:o.skuId,postageToolNum:e[o.skuId]?e[o.skuId].num:0}));if(this.ctx.event.emit("postagetool:limitInfo",l),r&&r.length>0){var d=r.filter(e=>t.indexOf(""+e.skuId)>-1);this.ctx.event.emit("postagetool:unavailableItem",d)}this.processPostageModel(Object(n.a)({},this.ctx.data.postageModel,u))}}).catch(e=>{Object(h.b)(e,{message:e.msg||"订单信息更新失败，请刷新重试"}),this.ctx.event.emit("postagetool:unavailableItem",t.map(e=>({skuId:e})))})},calcPostageMeetInfo(e){var{skus:o,isBackend:t=!0}=e;this.fetchPromotionJSON=JSON.stringify(o),this.calcByFrontend(o),t&&this.calcByBackendThrottle(o)},async setCouponModel(e){var o,{tradeConfirmation:t}=e,s=(null==t?void 0:t.coupons)||[],i=(null==t?void 0:t.deliveryCoupons)||[],a=(null==t?void 0:t.unavailableCoupons)||[],c=(null==t?void 0:t.unavailableDeliveryCoupons)||[],u=(null==t?void 0:t.isCouponOverlyingOptimal)||!1,{bookKey:l}=this,d=[...s],{recommendedCoupons:p,lastActivities:h}=this.ctx.data.couponModel,v=d.filter(e=>e.choose),C=v[0]||{};if(this.ctx.data.order.newCouponProcess)o=null==C?void 0:C.id;else{o=this.getOldCouponChosenId(d);var y=Object(f.b)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS")||{};o=(null==y?void 0:y.chosenId)||o}if(this.ctx.data.couponModel={chosenId:o||0,unavailableCoupons:a,availableCoupons:d,availableDeliveryCoupons:i,unavailableDeliveryCoupons:c,chosenCoupon:this.findCouponById(o,d),lastActivities:h},e.displayConfig.useExternalAsset){var m=await Object(r.a)(l),{coupon:g}=m,x=[],O=[];g&&g.length&&g.forEach(e=>{e.outer=1,e.startAt/=1e3,e.endAt/=1e3,(e.available?x:O).push(e)}),this.ctx.data.couponModel={chosenId:o,unavailableCoupons:[...a,...O],availableCoupons:[...d,...x],chosenCoupon:C,lastActivities:h}}if(d.some(e=>e.canOverlying)){var b=v.map(e=>e.id),P=p||[...v],I=this.getCouponRecommendStatus({isCouponOverlyingOptimal:u,oldRecommendedCoupons:p,recommendedCoupons:P,chosenCoupons:v});this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{chosenCoupons:v,chosenIds:b,recommendedCoupons:P,isRecommendedCoupons:I}),this.initOrderedChosenCouponList(v)}this.separateChosedCoupon(),this.judgeCouponExclusion(e)},separateChosedCoupon(){var{availableDeliveryCoupons:e}=this.ctx.data.couponModel,o=e.filter(e=>e.choose);this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{chosenDeliveryCoupons:o,chosenDeliveryCoupon:o[0]||{}})},setDeliveryCouponChosenIdProcess(e,o){if(-1===e)return o.chosenDeliveryCoupons=[];var{availableDeliveryCoupons:t,chosenDeliveryCoupons:n}=o,s=this.findCouponById(e,t),i=n.findIndex(o=>o.id===e);s&&i>-1?o.chosenDeliveryCoupons=[]:(o.chosenDeliveryCoupon=[s],o.chosenDeliveryCoupons=[s])},setCouponChosenIdProcess(e,o){var t,{couponModel:s,order:i}=this.ctx.data;if(e||(t=()=>Object(p.a)("已选择最佳优惠"),s.chosenCoupons=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16!==o})),16===o)return e?this.setDeliveryCouponChosenIdProcess(e,s):s.chosenDeliveryCoupons=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16===o}),this.ctx.event.emit("onCouponChange",t);var a=this.findCouponById(e,s.availableCoupons),r=Object(n.a)({},s,{chosenId:e,chosenCoupon:a});if(!i.newCouponProcess)return this.ctx.data.isInitCoupon=!1,this.ctx.data.couponModel=r,this.ctx.event.emit("onCouponChange"),void Object(v.g)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS",r);if(s.chosenCoupons){var c,u,l,{chosenCoupons:d=[]}=s,h=d.findIndex(o=>o.id===e);if(e&&h<0){if(-1===e)d=[],this.initOrderedChosenCouponList(d,!1);else{var f=d.some(e=>e.canOverlying),C=a.canOverlying;d=f&&C?d.concat(a):[a],this.updateOrderChosenCouponList(a,!f||!C)}}else e?(d.splice(h,1),this.removeOrderChosenCouponList(e)):(d=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16!==o}),this.initOrderedChosenCouponList(s.recommendedCoupons,!1)),l=d[d.length-1],Object.assign(r,{chosenCoupon:l||{},chosenId:null==(u=l)?void 0:u.id});var y=null==(c=d)?void 0:c.map(e=>e.id);Object.assign(r,{chosenCoupons:d,chosenIds:y})}this.ctx.data.couponModel=r,this.ctx.event.emit("onCouponChange",t)},addCouponProcess(e){var{availableCoupons:o}=this.ctx.data.couponModel;o.push(e),this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{availableCoupons:[...o]}),this.ctx.event.emit("onCouponChange")},exchangeCouponPromise(e){var o,t,{state:s}=this.ctx.data,a={goods:s.goods.list.map((e,o)=>{var t,i,a,r=Object(n.a)({},Object(c.a)(e,["skuId","goodsId","goodsType","price","payPrice","num","groupIds","itemBizMarkCode"]),Object(c.a)(null!=(t=null==(i=s.order.ump)||null==(a=i.activities)?void 0:a[o])?t:{},["activityId","activityType","activityAlias"]));return Array.isArray(e.deliverOptions)&&e.deliverOptions.length&&(r.deliverTime=e.deliverTimes,r.periodNum=e.deliverOptions.length),r}),seller:s.order.seller,postage:s.pay.postage,userCouponCode:e.replace(/\s/g,""),extendScene:{LADDER_NUM:(null!=(o=null==(t=s.order.config)?void 0:t.ladderNum)?o:0).toString()}};return i.a.exchangeCoupon(a)},findCouponById:(e,o)=>(null==o?void 0:o.find(o=>o.id===e))||{},setRewardModel(e){var{tradeConfirmation:o}=e,t=null==o?void 0:o.umpSendPromotionInfo,{coupons:s=[],couponsCode:i=[],score:r=0}=t||{},c=[];s.length&&c.push({title:"送优惠券",desc:s.map(e=>e.couponText||"送"+e.num+"张"+e.condition+(e.discount>0?"打":"减")+e.valueDesc+e.unitDesc+"优惠券")}),r>0&&c.push({title:"送积分",desc:["送"+r+"积分"]}),i.length&&c.push({title:"送优惠码",desc:i.map(e=>e.couponText||"送"+e.num+"个"+e.condition+(e.discount>0?"打":"减")+e.valueDesc+e.unitDesc+"优惠码")});var u=((null==o?void 0:o.cashBackList)||[]).find(e=>e.cashBackType===a.CashBackType.Store);if(u){var l=null==u?void 0:u.typeId,d=(null==u?void 0:u.value)||0;c.push({title:this.getCashBackTitle(l),desc:["该笔订单每件预计可返现"+(d/100).toFixed(2)+"元"]})}this.ctx.data.rewardModel=c.map(e=>Object(n.a)({},e,{desc:e.desc.join(","),descList:e.desc}))},formatGoodsList:e=>(void 0===e&&(e=[]),e.map(e=>{try{var o=JSON.parse(e.sku).map(e=>e.v).join("，");e.skuStr=o}catch(e){}return e})),getCashBackTitle:e=>({[a.CashBackTypeId.CashBack]:"订单返储值金",[a.CashBackTypeId.Tuan]:"团购返储值金"})[e]||"返储值金",initOrderedChosenCouponList(e,o){var t=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=t.length&&o?t.filter(o=>e.find(e=>e.id===o)):e.map(e=>e.id)},updateOrderChosenCouponList(e,o){var t=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=o?[e.id]:t.concat(e.id)},removeOrderChosenCouponList(e){var o=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=-1===e?[]:o.filter(o=>o!==e)},judgeCouponExclusion(e){var o,t,{lastActivities:s}=this.ctx.data.couponModel,i=null!=(o=null==(t=e.tradeConfirmation)?void 0:t.activities)?o:[];s||(s=i),this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{lastActivities:i})},getCouponRecommendStatus(e){var o,{isCouponOverlyingOptimal:t,recommendedCoupons:n,oldRecommendedCoupons:s,chosenCoupons:i}=e;return t?s?0===(null==(o=y()(n,i,(e,o)=>e.id===o.id))?void 0:o.length)?"recommend":"notRecommend":"recommend":"downgrade"},getOldCouponChosenId(e){var o,t,{isInitCoupon:n,pay:{realPay:s},couponModel:i}=this.ctx.data;return n?0===s?-1:null!=(o=e[0])&&o.value?null==(t=e[0])?void 0:t.id:-1:i.chosenId}},ud:!0},O=t("9ZMt");o.default=O.default.component(x)},SyCk:function(e,o,t){var n=t("RqPZ"),s=t("ckUF");e.exports=function(e){return null!=e&&s(e.length)&&!n(e)}},T9Ud:function(e,o){e.exports=function(e){return null!=e&&"object"==typeof e}},TsNJ:function(e,o){e.exports=function(e){return function(o){return e(o)}}},UgeB:function(e,o,t){var n=t("GI0s"),s=t("T9Ud");e.exports=function(e){return s(e)&&"[object Arguments]"==n(e)}},WKuG:function(e,o,t){var n=t("mzbm"),s=t("IqJI"),i=t("bim0"),a=t("nxZd"),r=t("mH3y"),c=i(function(e,o){var t=r(o);return a(t)&&(t=void 0),a(e)?n(e,s(o,1,a,!0),void 0,t):[]});e.exports=c},YaJL:function(e,o,t){var n=t("LSEb"),s=function(){try{var e=n(Object,"defineProperty");return e({},"",{}),e}catch(e){}}();e.exports=s},bim0:function(e,o,t){var n=t("yoW1"),s=t("B4Jh"),i=t("yqAG");e.exports=function(e,o){return i(s(e,o,n),e+"")}},ckUF:function(e,o){e.exports=function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=9007199254740991}},"f/Xo":function(e,o){e.exports=function(e){return function(){return e}}},fRAL:function(e,o){e.exports=function(e,o,t){switch(t.length){case 0:return e.call(o);case 1:return e.call(o,t[0]);case 2:return e.call(o,t[0],t[1]);case 3:return e.call(o,t[0],t[1],t[2]);}return e.apply(o,t)}},gwRl:function(e,o){e.exports=function(e,o){for(var t=-1,n=o.length,s=e.length;++t<n;)e[s+t]=o[t];return e}},kUIa:function(e,o,t){o.__esModule=!0},lLPU:function(e,o,t){var n=t("f/Xo"),s=t("YaJL"),i=t("yoW1"),a=s?function(e,o){return s(e,"toString",{configurable:!0,enumerable:!1,value:n(o),writable:!0})}:i;e.exports=a},lYsT:function(e,o,t){var n=t("UgeB"),s=t("T9Ud"),i=Object.prototype,a=i.hasOwnProperty,r=i.propertyIsEnumerable,c=n(function(){return arguments}())?n:function(e){return s(e)&&a.call(e,"callee")&&!r.call(e,"callee")};e.exports=c},m8h5:function(e,o,t){o.__esModule=!0},mH3y:function(e,o){e.exports=function(e){var o=null==e?0:e.length;return o?e[o-1]:void 0}},mzbm:function(e,o,t){var n=t("GE03"),s=t("l3+0"),i=t("BAZ7"),a=t("NmMy"),r=t("TsNJ"),c=t("+165");e.exports=function(e,o,t,u){var l=-1,d=s,p=!0,h=e.length,v=[],f=o.length;if(!h)return v;t&&(o=a(o,r(t))),u?(d=i,p=!1):o.length>=200&&(d=c,p=!1,o=new n(o));e:for(;++l<h;){var C=e[l],y=null==t?C:t(C);if(C=u||0!==C?C:0,p&&y==y){for(var m=f;m--;)if(o[m]===y)continue e;v.push(C)}else d(o,y,u)||v.push(C)}return v}},nxZd:function(e,o,t){var n=t("SyCk"),s=t("T9Ud");e.exports=function(e){return s(e)&&n(e)}},qt7L:function(e,o,t){o.__esModule=!0},skK2:function(e,o,t){o.__esModule=!0,o.CashBackTypeId=o.CashBackType=void 0,function(e){e[e.Store=2]="Store"}(o.CashBackType||(o.CashBackType={})),function(e){e[e.Tuan=2]="Tuan",e[e.CashBack=203]="CashBack"}(o.CashBackTypeId||(o.CashBackTypeId={}))},u7St:function(e,o){var t=Date.now;e.exports=function(e){var o=0,n=0;return function(){var s=t(),i=16-(s-n);if(n=s,i>0){if(++o>=800)return arguments[0]}else o=0;return e.apply(void 0,arguments)}}},wH4f:function(e,o,t){var n,s,i;o.__esModule=!0,o.initGrouponModel=o.ExpressType=o.grouponMemberReceiveConfig=o.grouponOptionalReceiveConfig=o.GrouponReceive=o.initGroupData=void 0,o.initGroupData={isGroupon:!1,isHeader:!1,isChecked:!1,receiveState:1,groupHeader:{}},function(e){e[e.ForbidReceive=0]="ForbidReceive",e[e.OptionalReceive=1]="OptionalReceive",e[e.ForceReceive=2]="ForceReceive"}(i=o.GrouponReceive||(o.GrouponReceive={})),o.grouponOptionalReceiveConfig=((n={})[i.OptionalReceive]={headerTitle:"若团员选择团长代收，团员商品将发货给你（为确保及时收取包裹，团长的收货信息将会展示给团员）",popContent:"团员可选择包裹由团长代收，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团员可及时联系团长领取包裹，团长的手机号将会展示给团员。"},n[i.ForceReceive]={headerTitle:"所有团员购买的商品都由团长代收（为确保及时收取包裹，团长的收货信息将会展示给团员）",popContent:"该团由团长代收包裹，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团员可及时联系团长领取包裹，团长的手机号将会展示给团员。"},n),o.grouponMemberReceiveConfig=((s={})[i.OptionalReceive]={headerTitle:"团长代收包裹（为确保团长及时分发包裹，手机号会展示给团长）",popContent:"团员可选择包裹由团长代收，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团长可及时联系团员分发包裹，团员的手机号将会展示给团长。"},s[i.ForceReceive]={headerTitle:"该团由团长代收包裹（为确保团长及时分发包裹，手机号会展示给团长）",popContent:"该团由团长代收包裹，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团长可及时联系团员分发包裹，团员的手机号将会展示给团长。"},s),function(e){e.EXPRESS="express"}(o.ExpressType||(o.ExpressType={})),o.initGrouponModel={textConfig:{headerTitle:"",popContent:""},isGroupon:!1,expressType:"",showGroupHeader:!1,showGrouponMember:!1,receiveByGroupHeader:!1,grouponOptionalReceive:!1,isChecked:!1,headerInfo:{},receiveState:i.ForbidReceive,isHeader:!1,originGrouponData:{}}},yoW1:function(e,o){e.exports=function(e){return e}},yqAG:function(e,o,t){var n=t("lLPU"),s=t("u7St")(n);e.exports=s}})); 
 			}); 	require("packages/goods-minor/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/components/AddressCell';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/components/AddressCell.js';	define("packages/goods-minor/rt/sku-order-block-local/components/AddressCell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BeYb",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{BeYb:function(e,t,r){r.r(t);var n=r("nKXO"),s=r.n(n),u=r("wj1F"),o={props:{item:Object},data:()=>({}),computed:{value(){var{item:e={}}=this;if(s.a.isEmpty(e))return{icon:"",text:"未获取收货地址，请新建收货地址"};var{userName:t="",tel:r="",addressDetail:n="",houseNumber:u=""}=e;return{icon:"location-o",text:t+" "+r+" "+n+" "+u}}},methods:{onCellClick(e){this.$emit("cell-click",e),this.onLogger()},onLogger(){this.value.icon?Object(u.e)():Object(u.m)()}},ud:!0},i=r("9ZMt");t.default=i.default.component(o)},URSu:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r("bb6g"),s=n.__importDefault(r("h9bJ")),u=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,s.default)(e)?(r=n.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){r[e]=u(r[e],t[e])}),r):"object"!=typeof t||null===t?n.__assign(n.__assign({},e),t):(r=n.__assign({},e),n.__spreadArray([],Object.keys(r).concat(Object.keys(t)),!0).reduce(function(e,s){var o;return n.__assign(n.__assign({},e),((o={})[s]=u(r[s],t[s]),o))},{}));var r};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var r=e[0];return"object"!=typeof r?r:(0,s.default)(r)?n.__spreadArray([],r,!0):n.__assign({},r)}return e.reduce(function(e,t){return null==e?n.__assign(n.__assign({},e),t):"object"!=typeof e?e:u(e,t)})}}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/components/AddressCell.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/components/ContactCell';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/components/ContactCell.js';	define("packages/goods-minor/rt/sku-order-block-local/components/ContactCell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YGnD",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{URSu:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r("bb6g"),a=n.__importDefault(r("h9bJ")),s=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,a.default)(e)?(r=n.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){r[e]=s(r[e],t[e])}),r):"object"!=typeof t||null===t?n.__assign(n.__assign({},e),t):(r=n.__assign({},e),n.__spreadArray([],Object.keys(r).concat(Object.keys(t)),!0).reduce(function(e,a){var u;return n.__assign(n.__assign({},e),((u={})[a]=s(r[a],t[a]),u))},{}));var r};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var r=e[0];return"object"!=typeof r?r:(0,a.default)(r)?n.__spreadArray([],r,!0):n.__assign({},r)}return e.reduce(function(e,t){return null==e?n.__assign(n.__assign({},e),t):"object"!=typeof e?e:s(e,t)})}},YGnD:function(e,t,r){r.r(t);var n=r("nKXO"),a=r.n(n),s=r("wj1F"),u={props:{item:Object},data:()=>({}),computed:{value(){var{item:e={}}=this;if(a.a.isEmpty(e))return{class:"contact-cell__value--gray",text:"请添加联系人"};var{userName:t,telephone:r}=e;return{class:"contact-cell__value--black",text:t+" "+r}}},methods:{onCellClick(e){this.$emit("cell-click",e),this.onLogger()},onLogger(){"请添加联系人"===this.value.text?Object(s.n)():Object(s.j)()}},ud:!0},c=r("9ZMt");t.default=c.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/components/ContactCell.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.js';	define("packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+pYG",Object.assign({},require("~/v.js").modules,{"+pYG":function(e,r,t){t.r(r);var i={methods:{onClickInfoIcon(){this.$emit("click")}},ud:!0},c=t("9ZMt");r.default=c.default.component(i)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/components/CouponCellTitle.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/components/MessageCell';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/components/MessageCell.js';	define("packages/goods-minor/rt/sku-order-block-local/components/MessageCell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3O1I",Object.assign({},require("~/v.js").modules,{"3O1I":function(e,t,s){s.r(t);var r={props:{order:{type:Object,default:()=>({buyerMsg:""})},goods:{type:Object,default:()=>({list:[]})}},data:()=>({}),computed:{hasGoods(){var e,t;return!(null==(e=this.goods)||null==(t=e.list)||!t.length)}},methods:{handleChange(e){this.$emit("change",e.value)},handleFocus(){this.$emit("focus")}},ud:!0},u=s("9ZMt");t.default=u.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/components/MessageCell.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.js';	define("packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("COK7",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{COK7:function(e,t,a){a.r(t);var d=a("Fcif"),i=a("NYj+"),o=a("kc0U"),r=a("pOq+"),s=a("wj1F"),l=Object(o.a)("sku-order-collapse-item"),n={props:Object(d.a)({},i.a,{isLink:{type:Boolean,default:!0},name:[Number,String],disabled:Boolean,useDefaultHeader:[Boolean,String,Number],display:{type:Object,default:()=>({})},goods:{type:Object,default:()=>({})},orderPayment:{type:Object,default:()=>({})},customStyle:String}),data:()=>({expanded:!1,wrapperStyle:Object(r.a)({height:0})}),computed:{classes(){return{title:l("title",{expanded:this.expanded,disabled:this.disabled}),wrapper:l("wrapper")+" "+this.contentClass,content:l("content")}}},watch:{expanded(e){var t={};t.height=e?"auto":0,this.wrapperStyle=Object(r.a)(t),setTimeout(()=>this.$emit("expanded"),0)}},methods:{onClick(){this.disabled||(this.toggle(),this.onLogger())},toggle(e){void 0===e&&(e=!this.expanded),this.expanded=e},onLogger(){var e,t,a,d,i=(null==(e=this.goods)||null==(t=e.list)?void 0:t.length)&&!(null!=(a=this.display)&&a.forbidCoupon),o=((null==(d=this.orderPayment)?void 0:d.orderPromotions)||[]).length>0;i&&Object(s.l)(),o&&Object(s.b)()}},ud:!0},u=a("9ZMt");t.default=u.default.component(n)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/components/SkuOrderCollpaseItem.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Fhpy",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Fhpy:function(e,t,r){r.r(t);var a=r("YeA1"),s=r("nKXO"),n=r.n(s),o=r("wj1F"),i={props:{skuHeight:Number},data:()=>({prepareData:{},orderPayment:{},excludePayTools:[],theme:{},payChannels:[],goodsAlias:"",lockState:{isLocked:!1}}),computed:{prepared(){return!n.a.isEmpty(this.prepareData)},amount(){return this.orderPayment.realPay||0},showCashier(){return this.amount&&this.prepared&&!this.orderWarning},showWarning(){return this.orderWarning&&this.prepared},skuExcludePayTools(){var{payChannels:e=[]}=this,t=[];return e.every(e=>"PRIOR_USE"!==e.payChannel)&&t.push("PRIOR_USE"),e.every(e=>"INSTALMENT"!==e.payChannel)&&t.push("INSTALMENT"),Array.from(new Set(t.concat(this.excludePayTools)))},orderWarning(){var{isLocked:e,type:t,message:r}=this.lockState,a="";return e&&"loading"!==t&&(a=r||""),a}},watch:{showCashier(){this.onReHeight()},showWarning(){this.onReHeight()}},created(){Object(a.b)(this,["prepareData","orderPayment","excludePayTools","theme","payChannels","goodsAlias","lockState"])},methods:{onReHeight(){this.$emit("re-height")},onPayChange(e){this.ctx.data.skuPayChannel=e,this.onReHeight(),Object(o.i)()},onPaySuccess(e){Object(o.s)(),this.beforePayResultHandler(),this.ctx.process.invoke("goToPaySuccess",e)},onPayError(e){this.beforePayResultHandler(),this.ctx.process.invoke("goToPayFail",e)},onPayNavigate(){this.beforePayResultHandler()},beforePayResultHandler(){this.ctx.event.emit("sku:hide_order")}},ud:!0},u=r("9ZMt");t.default=u.default.component(i)},URSu:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var a=r("bb6g"),s=a.__importDefault(r("h9bJ")),n=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,s.default)(e)?(r=a.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){r[e]=n(r[e],t[e])}),r):"object"!=typeof t||null===t?a.__assign(a.__assign({},e),t):(r=a.__assign({},e),a.__spreadArray([],Object.keys(r).concat(Object.keys(t)),!0).reduce(function(e,s){var o;return a.__assign(a.__assign({},e),((o={})[s]=n(r[s],t[s]),o))},{}));var r};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var r=e[0];return"object"!=typeof r?r:(0,s.default)(r)?a.__spreadArray([],r,!0):a.__assign({},r)}return e.reduce(function(e,t){return null==e?a.__assign(a.__assign({},e),t):"object"!=typeof e?e:n(e,t)})}}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/OrderBlock.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fjBw",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{BKL7:function(e,t,o){var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.jumpToLinkByLink=t.getPcOrMobileClientWidth=t.getFloatBase=t.isNewIphone=void 0;var i=o("9VdR"),r=n(o("hmrP"));function a(){var e=i.getSystemInfoSync().model.replace(/\s/g,"-");return /iphone-x|iPhone11|iPhone13|iPhone12(?!,8>)|iPhone14/i.test(e)}t.isNewIphone=a,t.getFloatBase=function(){return a()?84:50},t.getPcOrMobileClientWidth=function(){var e=i.getSystemInfoSync().windowWidth,t=Math.min(e,540);return r.default.isMobile()||r.default.isIPad()?e:t},t.jumpToLinkByLink=function(e){var t=document.createElement("a");t.href=e,t.style.display="none",document.body.appendChild(t),t.click(),document.body.removeChild(t)}},URSu:function(e,t,o){Object.defineProperty(t,"__esModule",{value:!0});var n=o("bb6g"),i=n.__importDefault(o("h9bJ")),r=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,i.default)(e)?(o=n.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){o[e]=r(o[e],t[e])}),o):"object"!=typeof t||null===t?n.__assign(n.__assign({},e),t):(o=n.__assign({},e),n.__spreadArray([],Object.keys(o).concat(Object.keys(t)),!0).reduce(function(e,i){var a;return n.__assign(n.__assign({},e),((a={})[i]=r(o[i],t[i]),a))},{}));var o};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var o=e[0];return"object"!=typeof o?o:(0,i.default)(o)?n.__spreadArray([],o,!0):n.__assign({},o)}return e.reduce(function(e,t){return null==e?n.__assign(n.__assign({},e),t):"object"!=typeof e?e:r(e,t)})}},a0gO:function(e,t,o){var n=this&&this.__createBinding||(Object.create?function(e,t,o,n){void 0===n&&(n=o),Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[o]}})}:function(e,t,o,n){void 0===n&&(n=o),e[n]=t[o]}),i=this&&this.__exportStar||function(e,t){for(var o in e)"default"===o||Object.prototype.hasOwnProperty.call(t,o)||n(t,e,o)};Object.defineProperty(t,"__esModule",{value:!0}),i(o("BKL7"),t)},fjBw:function(e,t,o){o.r(t);var n=o("YeA1"),i=o("nKXO"),r=o.n(i),a=o("a0gO"),s=Object(a.isNewIphone)(),u={props:{zIndex:{type:Number,default:1e3},skuHeight:Number},data:()=>({lockState:{isLocked:!1},prepareData:{},theme:{},showList:!1,showDialog:!1,orderPayment:{}}),computed:{styles(){return{overlay:"background-color: transparent; z-index: "+this.zIndex+";",loading:"position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: "+this.zIndex+";"}},isLoading(){return this.lockState.isLocked&&"loading"===this.lockState.type},isOrderPrepared(){return!r.a.isEmpty(this.prepareData)},customStyle:()=>"",orderPromotions(){var e;return(null==(e=this.orderPayment)?void 0:e.orderPromotions)||[]},buttonStyle:()=>s?"padding-bottom: 42px":""},created(){Object(n.b)(this,["lockState","prepareData","orderPayment","theme"]),Object(n.d)(this,{onShowActivityList:()=>this.onShowActivityList(),onShowCouponDialog:()=>this.onShowCouponDialog()})},mounted(){},methods:{behaviorDidMount(){o.e("packages/async-main/chunk").then(o.bind(null,"9RNk")).then(e=>{var{behaviorInit:t}=e;t(this.$refs.behavior)})},closeActivity(){this.showList=!1},onShowActivityList(){this.showList=!0},closeCoupon(){this.showDialog=!1},onShowCouponDialog(){this.showDialog=!0}},ud:!0},c=o("9ZMt");t.default=c.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/OrderPopExtra.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bsRd",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{Hrzu:function(t,e,s){s.d(e,"a",function(){return d});var i=s("US/N"),r=s("Uol7");function a(){return Object(i.default)({origin:"cashier",method:"POST",path:"/wsctrade/uic/address/getAddressList.json",config:r.a,withCredentials:!0})}var o=[],d=function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!t&&o.length>0?Promise.resolve(o):a().then(function(t){return o=t,t}).catch(function(){return o=[],[]})}},Uol7:function(t,e,s){s.d(e,"a",function(){return i});var i={skipKdtId:!0,skipShopInfo:!0}},bsRd:function(t,e,s){s.r(e);var i=s("YeA1"),r=s("wj1F"),a=s("Hrzu"),o=s("78Jt"),d={props:{skuHeight:Number},data:()=>({goodsType:{},address:{id:0,list:[]},contact:{id:0,list:[]},show:!1}),computed:{selectedItem(){var{info:t}=this,{id:e=0,list:s=[]}=t;if(0===s.length)return null;var i=s.find(t=>t.id===e);return i||s.find(t=>t.isDefault)||s[0]},isPhysical(){return this.goodsType.isPhysical},isVirtualTicket(){return this.goodsType.isVirtualTicket},info(){var{isPhysical:t,isVirtualTicket:e,address:s,contact:i}=this;return t?s:e?i:{}},customStyle:()=>""},created(){Object(i.b)(this,["address","contact"]),Object(i.b)(this,{goodsType:()=>{this.getOrderContactInfo()}}),this.ctx.lambdas.onEvent("address-save",t=>this.afterSave(t)),this.ctx.lambdas.onEvent("address-delete",t=>this.afterDelete(t)),this.ctx.lambdas.onEvent("set_contact",t=>{var{contact:e}=t;return this.afterSave(e)}),this.ctx.lambdas.onEvent("delete_contact",t=>this.afterDelete(t)),this.getOrderContactInfo()},methods:{getOrderContactInfo(t){void 0===t&&(t=!1);var{isPhysical:e,isVirtualTicket:s}=this,i=[e&&Object(a.a)(t),s&&Object(o.a)(t)].filter(Boolean);return Promise.all(i).then(t=>{var[i]=t,r=this.parseOrderContactInfo(i);e?(this.address.id=r.id,this.address.list=r.list):s&&(this.contact.id=r.id,this.contact.list=r.list),this.updateLockState()}).catch(t=>{var e;null==(e=this.ctx.hummer)||e.capture("获取用户地址或联系人失败:"+t)})},parseOrderContactInfo(t){var e;if(!t||!t.length)return{id:0,list:[]};var s=t.sort((t,e)=>e.isDefault-t.isDefault);return{id:(null==(e=s[0])?void 0:e.id)||0,list:s}},afterSave(t){this.getOrderContactInfo(!0).then(()=>{this.onListSelect(t)})},afterDelete(){this.getOrderContactInfo(!0).then(()=>{this.selectedItem&&this.onListSelect(this.selectedItem)})},updateLockState(){var{isPhysical:t,isVirtualTicket:e}=this,{address:s,contact:i}=this;t&&!s.id?this.ctx.process.invoke("setLockState",{isLocked:!0,type:"invalid",message:"请选择收货地址"}):e&&!i.id?this.ctx.process.invoke("setLockState",{isLocked:!0,type:"invalid",message:"请选择联系人"}):(s.id||i.id)&&"invalid"===this.ctx.data.lockState.type&&this.ctx.process.invoke("setLockState",{isLocked:!1})},goToAddressEdit(t){var e="dbid="+this.ctx.lambdas.setDb({id:t,list:this.address.list,delta:1})+"&orderScene=sku_creat_order_component";this.ctx.dmc.navigate("/packages/trade-buy-subpage/order/address-edit/index?"+e)},goToContactEdit(t){var e=t?JSON.stringify(t):"";this.ctx.dmc.navigate("packages/trade-buy-subpage/order/contact/index?contactStr="+e+"&textRule=normal")},onCellClick(){this.selectedItem?(this.$emit("re-height"),this.show=!0):this.onListEdit()},onListClose(){this.show=!1},onListSelect(t){var{isPhysical:e,isVirtualTicket:s}=this,{id:i}=t;t.lat=String(t.lat),t.lon=String(t.lon),e&&(this.address.id=i,this.ctx.process.invoke("setOrderAddress",t),Object(r.g)()),s&&(this.contact.id=i,this.ctx.process.invoke("setOrderContact",t),Object(r.h)()),this.updateLockState(),this.onListClose()},onListEdit(t){var{isPhysical:e,isVirtualTicket:s}=this;e&&(this.goToAddressEdit(null==t?void 0:t.id),this.onLogAddressClick(null==t?void 0:t.id)),s&&(this.goToContactEdit(t),this.onLogContactClick(t)),this.onListClose()},onLogAddressClick(t){this.selectedItem&&(t?Object(r.t)():Object(r.c)())},onLogContactClick(t){this.selectedItem&&(t?Object(r.u)():Object(r.d)())}},ud:!0},c=s("9ZMt");e.default=c.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderContactInfo.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("joMs",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{URSu:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var s=r("bb6g"),o=s.__importDefault(r("h9bJ")),n=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,o.default)(e)?(r=s.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){r[e]=n(r[e],t[e])}),r):"object"!=typeof t||null===t?s.__assign(s.__assign({},e),t):(r=s.__assign({},e),s.__spreadArray([],Object.keys(r).concat(Object.keys(t)),!0).reduce(function(e,o){var a;return s.__assign(s.__assign({},e),((a={})[o]=n(r[o],t[o]),a))},{}));var r};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var r=e[0];return"object"!=typeof r?r:(0,o.default)(r)?s.__spreadArray([],r,!0):s.__assign({},r)}return e.reduce(function(e,t){return null==e?s.__assign(s.__assign({},e),t):"object"!=typeof e?e:n(e,t)})}},hEKJ:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var s=function(e){return Math.round(100*parseFloat(e))};t.default=s,e.exports=t.default},joMs:function(e,t,r){r.r(t);var s=r("YeA1"),o=r("xtt0"),n=r.n(o),a=r("nKXO"),i=r.n(a),u=r("KrsW"),c=r("wj1F"),d={mixins:[u.b.externalClassesMixin(["order-pay-class"])],props:{skuHeight:Number},data:()=>({prepareData:{},orderPayment:{},display:{},theme:{},order:{},goods:{list:[],unavailable:[]}}),computed:{hasGoods(){return this.goods.list.length>0},showDecreaseAmount(){return this.orderPayment.decrease},decreaseAmount(){return n.a.toYuan(this.orderPayment.decrease||0)},decreaseAmountStyle(){return"color: "+this.theme.general},isOrderPrepared(){return!i.a.isEmpty(this.prepareData)},customStyle(){var{skuHeight:e}=this;return e?"min-height: "+e+"px; max-height: 80vh;":""}},created(){Object(s.b)(this,["prepareData","orderPayment","display","goods","theme","order"]),Object(s.d)(this,{showCouponList:()=>this.onShowCouponList()})},methods:{onShowCouponList(){this.onReHeight(),Object(c.k)()},onShowActivityList(){this.ctx.event.emit("onShowActivityList"),this.onReHeight(),Object(c.a)()},onReHeight(){this.$emit("re-height")},onExpanded(){this.onReHeight()},onCouponCellTitleClick(){this.ctx.event.emit("onShowCouponDialog")},onInputMessageChange(e){this.ctx.data.order={buyerMsg:e}},onInputMessageClick(){Object(c.f)()},messageClick(){Object(c.p)()}},ud:!0},h=r("9ZMt");t.default=h.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderInfo.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GfHw",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{GfHw:function(e,t,i){i.r(t);var s=i("YeA1"),o=i("uzJ0"),r=i.n(o),n=i("Tewj"),a={props:{opt:Object},data:()=>({lockState:{isLocked:!1},orderPayment:{},skuPayChannel:"",theme:{},isFirstOpen:!0}),computed:{isCanPay(){return!this.lockState.isLocked},isLoading(){return this.lockState.isLocked&&"loading"===this.lockState.type},isOrderWarning(){return this.lockState.isLocked&&"loading"!==this.lockState.type},totalPrice(){var{realPay:e=0}=this.orderPayment;return"¥"+r()(String(e))},freight(){var{postage:e=0}=this.orderPayment;return e?"含运费¥"+r()(String(e)):0},payText(){return this.isOrderWarning||this.isPriorUse?"提交订单":"立即支付"},isPriorUse(){return"PRIOR_USE"===this.skuPayChannel},isSelectedSkuComb(){return!(!this.opt.noneSku&&!this.opt.selectedSkuComb)},isDisabled(){return!this.isCanPay},btnStyle(){return this.theme?"background: "+this.theme.general+"; color: "+this.theme["main-text"]:"background: #f44; color: #fff"}},created(){Object(s.b)(this,["lockState","orderPayment","skuPayChannel","theme"]),n.default.on("sku:num-change",e=>this.skuNumChange(e)),n.default.on("orderSku:hide",()=>this.handleSkuHide()),Object(s.d)(this,{"goodsBook:load":this.goodsBookLoad.bind(this),"skuBookkey:finish":this.fetchSkuByBookKey.bind(this)})},destroyed(){n.default.off("sku:num-change"),n.default.off("orderSku:hide")},methods:{handleSkuHide(){this.$emit("change",null),this.isFirstOpen=!0,this.ctx.process.invoke("setLockState",{isLocked:!1})},goodsBookLoad(){this.$emit("change",null),this.ctx.process.invoke("setLockState",{isLocked:!0,type:"loading"})},onPay(){var e=this.isCanPay&&this.isSelectedSkuComb;this.$emit("pay",e)},fetchSkuByBookKey(e){e?(this.$emit("change",e.bookKey),this.isFirstOpen=!1,this.ctx.process.invokePipe("prepareByBookKey",e)):this.ctx.process.invoke("setLockState",{isLocked:!1})},skuNumChange(e){e<this.opt.stepperMinLimit||e>this.opt.stepperMaxLimit||this.opt.bookKey&&e&&this.isSelectedSkuComb&&this.ctx.process.invokePipe("setOrderItemNum",e)}},ud:!0},h=i("9ZMt");t.default=h.default.component(a)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPayBtn.js");
 		__wxRoute = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.js';	define("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vo7y",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"42tT":function(e,t,s){var i=s("nKXO"),u=s.n(i),r=s("Fcif"),n=s("KEq0"),a=s.n(n),o=s("NHEX"),c=s.n(o),l=s("5Xe+"),d=s.n(l),k=s("Nvad");function h(e){return function(t){return Object.prototype.toString.call(t)==="[object "+e+"]"}}var m={isNumber:h("Number"),isString:h("String"),isBoolean:h("Boolean"),isNull:h("Null"),isUndefined:h("Undefined"),isSymbol:h("Symbol"),isFunction:h("Function"),isPureObject:h("Object"),isArray:h("Array")};function S(e,t){void 0===e&&(e=[]),void 0===t&&(t=[]);var s=[];return e.forEach(e=>{t.forEach(t=>{(m.isPureObject(e)&&m.isPureObject(t)&&e.type!==t.type||m.isString(e)&&m.isString(t)&&t!==e||m.isString(t)&&m.isPureObject(e)&&t!==e.text||m.isString(e)&&m.isPureObject(t)&&e!==t.text)&&s.unshift(e)})}),s}function v(e){var{selectedSkuComb:t,sku:s,goods:i}=e,u=s.priceTags||s.tags||[],r=t||s,{priceTitle:n,notShowPriceTitle:a}=r,{priceTags:o=[]}=i||{};if(a)return[...o];var c=[];if(t&&!t.noneSku){if(Array.isArray(n))c=[...S(u,n),...n];else if(n){c=[...S(u,[n]),n]}else c=u;}else c=u;return[...c,...o]}var f=s("Tr24"),p=s("TtQZ"),b=s("dKdR"),g=s("cJj0");function O(e,t){var s=function(e,t){var s=(null==e?void 0:e.limit)||{},{quotaCycle:i,startSaleNum:u}=s,{buyWayText:n,showPeriodText:a}=e;return Object(r.a)({},s,{quotaPeriod:i||0,startSaleNum:u||1,buyWayText:n,showPeriodText:a,quota:t})}(e,t),i=Object(b.b)(s),{hideQuotaText:u}=e;return u?"":i||""}function x(e,t){var{limit:s={}}=e,i=function(e){var{quota:t,singleQuota:s,quotaUsed:i}=e;return!!s&&(!t||t-i>s)}(s),u=function(e,t){return t?null==e?void 0:e.singleQuota:(null==e?void 0:e.quota)||0}(s,i),r=function(e,t){return t?0:(null==e?void 0:e.quotaUsed)||0}(s,i),n=O(e,u),{stepperLimit:a,limitType:o}=function(e,t,s){var i=e-t,u=function(e,t,s){return e>0&&e-t<=s}(e,t,s);return{stepperLimit:u?Math.max(0,i):s,limitType:u?g.b.QUOTA_LIMIT:g.b.STOCK_LIMIT}}(u,r,t);return{quotaText:n,quota:u,quotaUsed:r,stepperLimit:a,limitType:o}}var y=s("9ZMt"),C=s("tS13"),F=s("gBZH");function T(e,t,s){var{authTypeList:i,authScene:u,accountUnionScene:r,skuScene:n}=e;return t||(i||[]).length>0||s?"":u||r||""}function D(e,t,s){return t?[]:s?["mobile"]:e.authTypeList||[]}function j(e,t,s){var{skuScene:i}=s,u=(null==e?void 0:e.isHaitao)&&i!==C.b.ADD_CART,r=function(e,t){if("qq"!==y.default.getEnv())return!1;var{noNeedUnionScene:s}=e;if(void 0!==s)return s;var{accountUnionScene:i}=t;return[F.a.ADD_CART,F.a.NORMAL_BUY].includes(i)}(t,s);return{authScene:T(s,r,u),authTypeList:D(s,r,u)}}function N(e,t,s){var i=!Object(p.g)(null==t?void 0:t.tree),{picture:u}=e,{currentImage:r,selectedText:n,selectedSkuComb:o,pointsConfig:l,extraData:{view:h}}=s,{pricePrefix:m,priceSymbol:S="￥",hideStock:f}=t,{showPrice:b,showOldPrice:g}=function(e){var{sku:t,selectedSkuComb:s,pointsConfig:i,view:u}=e,r=d()(t,["price","oldPrice","minPrice","maxPrice","oldMinPrice","oldMaxPrice","pointsPriceText","pointsPrice","priceRangeTypeStart"]);if(s&&!t.noneSku&&(null==u||!u.showPriceRange)){var{price:n,oldPrice:a,pointsPriceText:o,pointsPrice:c}=s;r={price:n,oldPrice:a,pointsPriceText:o,pointsPrice:c}}var{price:l=-1,showPriceRange:h}=u||{};return-1===l||h||Object.assign(r,u),Object(k.a)(r,null==i?void 0:i.name)}({sku:t,selectedSkuComb:o,pointsConfig:l,view:h}),O=c()(t,"stockUnit","件"),x=c()(t,"stockThreshold",50),y=o?null==o?void 0:o.stockNum:t.stockNum;return{showImage:i,pricePrefix:m,priceSymbol:S,price:Object(k.b)(b),oldPrice:Object(k.b)(g),stockThreshold:x,stockNum:y,stockUnit:O,selectedText:n,hideStock:(null==h?void 0:h.hideStock)||(null==o?void 0:o.hideStock)||f,headerImage:a()(r||u,"small"),tags:(null==h?void 0:h.tags)||v({goods:e,sku:t,selectedSkuComb:o})}}function _(e,t){var{kdtId:s,skuConfig:i,event:u,selectedSkuComb:n}=t,{authAllowDeny:a,skuScene:o,notNeedUpdateNicknameAndAvatar:c}=u,{stockRemindStatus:l,showStockLackReminder:k}=e,{authScene:h,authTypeList:m}=j(e,i,u);return{buttons:(e=>{var{skuScene:t,buyText:s,addCartText:i,previewText:u,disableText:n,customBtnText:a,customBtnStyle:o,isCustomBtnDisabled:c,noNeedUnionScene:l,auth:d,selectedSkuComb:k,stockRemindStatus:h,showStockLackReminder:m}=e,S=[],v={noNeedUnionScene:l,auth:d,disable:!1},f=Object(r.a)({primary:!0,submitAction:C.c.TRADE_SUBMIT,skuScene:C.b.BUY,text:s||"立即购买"},v),p=Object(r.a)({primary:!1,submitAction:C.c.TRADE_SUBMIT,skuScene:C.b.ADD_CART,text:i||"加入购物车"},v);switch(m&&0===(null==k?void 0:k.stockNum)&&(t=C.b.SUBSCRIBE),t){case C.b.ADD_CART:S=[p];break;case C.b.SEL_SKU:S=[p,f];break;case C.b.BUY:f.text=s||"下一步",S=[f];break;case C.b.DISABLE:f.text=n||"此商品限制购买",f.submitAction=C.c.BREAK,f.skuScene=C.b.CUSTOM,f.disable=!0,S=[f];break;case C.b.PREVIEW_SKU:f.text=u||"我知道了",f.submitAction=C.c.BREAK,f.skuScene=C.b.CUSTOM,f.disable=!0,S=[f];break;case C.b.SUBSCRIBE:var{id:b}=k,g=h[b],O=g?"已提醒补货":"缺货中，提醒商家补货";f.text=O,f.submitAction=C.c.SUBSCRIBE,f.skuScene=C.b.SUBSCRIBE,f.disable=g,S=[f];break;case C.b.CUSTOM:f.text=a||"我知道了",f.submitAction=C.c.CUSTOM,f.skuScene=C.b.CUSTOM,f.disable=c,f.customBtnStyle=o,S=[f];}return S})(Object(r.a)({skuScene:o,auth:{authStyle:g.a,authTypeList:m,authScene:h,authAllowDeny:a,notNeedUpdateNicknameAndAvatar:c}},d()(i,["buyText","addCartText","previewText","disableText","customBtnText","customBtnStyle","isCustomBtnDisabled","noNeedUnionScene"]),{stockRemindStatus:l,showStockLackReminder:k,selectedSkuComb:n})),kdtId:s}}var P=s("fSlU");t.a={data:()=>({pickerOpts:{},headerOpt:{},rowOpt:{},messagesOpt:{},birtydayInfo:{},stepperOpt:{},footerOpt:{},selected:{}}),logicData:()=>({hasInit:!1,selectedSkuComb:null,currentImage:"",selectedText:"",skuValue:{},selectTextExtra:{selectValueList:[],unSelectNameList:[]},selectedSkuValues:[],messageValues:[],birthdayVal:{},loggerParams:{},selectedSkuEntries:{keys:[],values:[]}}),watch:{goods:{handler(e,t){var s,i;void 0===t&&(t={}),!((null==e?void 0:e.alias)!==(null==(s=t)?void 0:s.alias)||(null==e?void 0:e.id)!==(null==(i=t)?void 0:i.id))||u.a.isEmpty(t)?this.skuInit():this.resetSku()},immediate:!0},sku:{handler(){this.skuInit()},immediate:!0},skuConfig(){this.updateFooter()},event(e,t){var s,{resetSku:i=!1,resetStepperOnHide:u=!0}=(null==(s=this.event)?void 0:s.skuOptions)||{};((null==e?void 0:e.activityName)!==(null==t?void 0:t.activityName)||i)&&this.resetSku(),u&&this.updateStepper(!0),(null==e?void 0:e.skuScene)!==(null==t?void 0:t.skuScene)&&this.updateFooter()},extraData:{handler(e,t){JSON.stringify(e)!==JSON.stringify(t)&&this.onExtraDataChange(e)},deep:!0},show:{handler(e){var t,s;e&&(this.setSimpleSkuList(null==(t=this.sku)?void 0:t.list),null==(s=this.emitSelected)||s.call(this))},immediate:!0}},methods:{skuInit(){var e;if(!u.a.isEmpty(this.goods)&&!u.a.isEmpty(this.sku)){var t,s,i;this.birtydayInfo=this.sku.birthdayInfo||{},this.messagesOpt=function(e,t){var{messages:s=[]}=e;return{show:!(null==s||!s.length),messages:s,messageConfig:t,needPicker:s.length&&s.some(e=>["date","time","datetime"].indexOf(e.type)>-1)}}(this.sku,this.messageConfig),this.skeletonInfo=(t=this.sku,s=null==t?void 0:t.tree.length,{class:"sku-row-skeleton--"+((i=Object(p.g)(null==t?void 0:t.tree))?NaN:"normal"),height:89*(s-1)+(i?213:89)+"px"}),this.rowOpt=function(e,t,s){var{multiSkuDecision:i,skuScene:u,selected:r,skuValue:n}=s,{tree:a,list:o,isShowOldPrice:c=!1,activityInfo:l,disableSoldoutSku:d=!0}=e,{activityType:k}=l||{},h=Object(f.a)({tree:a,multiSkuDecision:i,list:o,isShowOldPrice:c,skuScene:u,goods:t,activityType:k});return{show:!(null==h||!h.length),tree:h,skuList:o,disableSoldoutSku:d,selectedSku:r,multiSkuDecision:i,skuScene:u,activityType:k,isShowOldPrice:c}}(this.sku,this.goods,{multiSkuDecision:this.multiSkuDecision||{},skuScene:null==(e=this.event)?void 0:e.skuScene,selected:this.selected,skuValue:this.skuValue});var r=Object(p.a)(this.sku,this.initialSku,this.selected);if(JSON.stringify(r)!==JSON.stringify(this.selected)||this.sku.noneSku)return this.selected=r,void this.onSelect({});this.updateView()}},updateHeader(){this.headerOpt=N(this.goods,this.sku,{currentImage:this.currentImage,selectedSkuComb:this.selectedSkuComb,pointsConfig:this.pointsConfig,selectedText:this.selectedText,extraData:this.extraData})},updateFooter(){this.footerOpt=_(this.goods,{kdtId:this.kdtId,skuConfig:this.skuConfig,event:this.event,selectedSkuComb:this.selectedSkuComb})},updateStepper(e){var t;void 0===e&&(e=!1),this.stepperOpt=function(e){var t,s,{selectedNum:i,sku:u,initialSku:r,extraData:{view:n},selectedSkuComb:a,reset:o}=e,{selectedNum:c}=r||{},l=(null==u||null==(t=u.limit)?void 0:t.startSaleNum)||1,d=(null==u||null==(s=u.limit)?void 0:s.quotaCycle)||0,k=null!=c?c:l,h=l<1?1:l,m=a?null==a?void 0:a.stockNum:u.stockNum,S=(null==n?void 0:n.stockNum)||m,{quotaText:v,stepperLimit:f,limitType:p,quota:b,quotaUsed:g}=x(u,S);return{show:!0,showTitle:!0,showQuotaText:!0,selectedNum:o?k:i||k,stepperMinLimit:h,stepperLimit:f,limitType:p,quotaText:v,startSaleNum:l,quota:b,quotaUsed:g,customOverLimit:!0,disableStepperInput:u.disableStepperInput,stepperTitle:(null==n?void 0:n.stepperTitle)||u.stepperTitle,quotaCycle:d}}({selectedNum:this.stepperOpt.selectedNum,sku:this.sku,initialSku:this.initialSku,extraData:this.extraData,selectedSkuComb:this.selectedSkuComb,reset:e}),void 0!==(null==(t=this.baseConfig)?void 0:t.isShowSkuStepper)&&(this.stepperOpt.show=this.baseConfig.isShowSkuStepper)},updateSelectedText(){this.selectedText=function(e){var{selectTextExtra:t,selectedSkuValues:s,selectedSkuComb:i,selected:u,sku:r,extraData:{view:n}}=e,{selectValueList:a=[],unSelectNameList:o=[]}=(null==n?void 0:n.selectTextExtra)||{},c=[...t.selectValueList,...a],l=[...t.unSelectNameList,...o];if(i&&!l.length){var d=[...s.map(e=>e.name||""),...c];return d.length?"已选 "+d.join(" "):""}var k=((null==r?void 0:r.tree)||[]).filter(e=>!u[e.kS]).map(e=>e.k).concat(l);return k.length?"请选择 "+k.join(" "):""}({selectTextExtra:this.selectTextExtra,selectedSkuValues:this.selectedSkuValues,selectedSkuComb:this.selectedSkuComb,selected:this.selected,sku:this.sku,extraData:this.extraData})},updateView(){this.updateSelectedText(),this.updateHeader(),this.updateFooter(),this.updateStepper()},onMessageChange(e){this.messageValues=e},onBirthdayChange(e){this.birthdayVal=e},onStepperChange(e){var t;Object(P.d)(e,{selectedNum:this.stepperOpt.selectedNum,goods:this.goods,selectedSkuComb:this.selectedSkuComb,sku:this.sku,selectedSkuValues:this.selectedSkuValues}),this.stepperOpt.selectedNum=e,null==(t=this.emitNumChange)||t.call(this)},onSelect(e){var t,{selected:s,currentImage:i,selectedSkuEntries:u,isSkuCombSelected:r,selectedSkuComb:n,selectedSkuValues:a}=Object(P.c)(e,{selected:this.selected,goods:this.goods,sku:this.sku});this.skuValue=e,this.selected=s,i&&(this.currentImage=i),this.selectedSkuComb=n,this.selectedSkuEntries=u,this.isSkuCombSelected=r,this.selectedSkuValues=a,this.updateView(),null==(t=this.emitSelected)||t.call(this)},onPreview(e){var t,s=Object(P.b)(e,{goods:this.goods,sku:this.sku,currentImage:this.currentImage});s&&(null==(t=this.emitPreview)||t.call(this,s))},onExtraDataChange(e){var t,{pluginsResultUpdate:s,viewUpdate:i}=e;s&&this.emitSelected(),i&&!u.a.isEmpty(this.sku)&&(null!=(t=e.view)&&t.selectTextExtra&&this.updateSelectedText(),this.updateHeader(),this.updateStepper())},validate(e){var{noToast:t=!1}=e||{};return Object(P.e)({btn:{},sku:this.sku,goods:this.goods,selectedSkuComb:this.selectedSkuComb,skuTree:this.rowOpt.tree,selectedNum:this.stepperOpt.selectedNum,selectedSkuEntries:this.selectedSkuEntries,event:this.event,extraData:this.extraData,messageValues:this.messageValues,isSkuCombSelected:this.isSkuCombSelected,selectedText:this.selectedText,noToast:t})},resetSku(){this.hasInit=!1,this.selectedSkuComb=null,this.isSkuCombSelected=!1,this.currentImage="",this.selectedText="",this.skuValue={},this.selected={},this.selectTextExtra={selectValueList:[],unSelectNameList:[]},this.selectedSkuValues=[],this.messageValues=[],this.skuInit()},clearSkuGlobalData(){y.default.setGlobal("_goodsCommonSkuList",[])},setSimpleSkuList(e){var t=[];if(Array.isArray(e)&&e.length>0){var s=[1,2,3,4,5];t=e.map(e=>{var t={stockNum:e.stockNum,customDisableSell:e.customDisableSell};return s.forEach(s=>{var i="s"+s;void 0!==e[i]&&(t[i]=e[i])}),t})}y.default.setGlobal("_goodsCommonSkuList",t)}}}},"6us3":function(e,t,s){s.d(t,"a",function(){return u}),s.d(t,"b",function(){return r});var i=s("Fcif");function u(e){return(e||[]).map(e=>{var t,{v:s}=e;if(e.largeImageMode){var u=[],r=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?u:r).push(e)}),s=[...u,...r],t=u.length}return Object(i.a)({},e,{v:s,topLength:t})})}function r(e,t){var s=function(e){var t=[],s=function(e){var{v:s,kS:u,kId:r}=e;s&&s.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(Object(i.a)({},e,{ks:u,kId:r}))})};for(var u of e)s(u);return t}(e.tree);return{imageList:s,imageUrls:s.map(e=>e.defaultSkuImg?t.picture+"#"+e.id:e.imgUrl)}}},"9Eee":function(e,t,s){s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),s.d(t,"c",function(){return l});var i=s("Fcif"),u=s("5Xe+"),r=s.n(u),n=s("TtQZ"),a=s("Bg0V");function o(e){var{isSkuCombSelected:t,sku:s,selectedSkuEntries:u}=e;return t?null!=s&&s.noneSku?Object(i.a)({},r()(s,["price","stockNum","pointsPrice","noneSku"]),{id:s.collectionId}):Object(n.e)(s.list,u):null}function c(e,t){var{couponId:s,pluginsResult:u,module:r,activityName:a,tradeData:o}=e,{selectedSkuEntries:c,skuTree:l}=t||{},d=Object(n.b)(c,l);return{submitAction:null==e?void 0:e.submitAction,skuScene:null==e?void 0:e.skuScene,activityName:a,skuData:o,couponId:s,pluginsResult:u,module:r,extraParams:Object(i.a)({},e,{skuNameForLog:d})}}function l(e){var{btn:t,sku:s,goods:i,selectedSkuComb:u,skuTree:r,selectedNum:n,selectedSkuEntries:o,event:l,extraData:d,messageValues:k,birthdayVal:h}=e,m=l.submitAction||t.submitAction,S=t.skuScene||l.skuScene;return c({couponId:s.couponId,pluginsResult:null==d?void 0:d.pluginsResult,module:null==l?void 0:l.module,activityName:null==l?void 0:l.activityName,submitAction:m,skuScene:S,tradeData:{goodsId:i.id,selectedSkuComb:u,messages:Object(a.c)(k),birthdayVal:h,selectedNum:n||1,cartMessages:Object(a.b)(k,s.messages)}},{skuTree:r,selectedSkuEntries:o})}},Bg0V:function(e,t,s){s.d(t,"a",function(){return r}),s.d(t,"c",function(){return n}),s.d(t,"b",function(){return a});var i=s("JijB"),u=s.n(i);function r(e,t){return void 0===t&&(t="date"),e?"datetime"===t?u()(e,"YYYY-MM-DD HH:mm"):u()(e,"YYYY-MM-DD"):""}function n(e){return e.reduce((e,t,s)=>(e["message_"+s]=t.value,e),{})}function a(e,t){return e.reduce((e,s,i)=>(t[i]&&(e[t[i].name]=s.value),e),{})}},Jcb6:function(e,t,s){function i(e){e=e.trim();var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),s=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),u=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||s||i||u}function u(e){return e&&e.areaCode&&"9"===e.areaCode[0]}function r(e,t){return u(e)?t&&t.length<=20:i(t)}function n(e,t,s){var i,u=String(e[t]||"").trim();switch(t){case"userName":return u&&u.length>15?"收货姓名不能超过 15 个字":u?"":"请填写姓名";case"tel":return r(e,u)?"":"请填写正确的电话";case"areaCode":return(null!=e&&null!==(i=e.county)&&void 0!==i&&i.length||"9"===u[0])&&u?"":"请补全所在地区信息";case"addressDetail":return u?"":"请填写详细地址";case"postalCode":return u&&!/^\d{6}$/.test(u)?"邮政编码格式不正确":"";case"houseNumber":return null!=s&&s.houseNumber?u?"":"请填写门牌号":"";default:return"";}}function a(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:["userName","tel","areaCode","addressDetail","houseNumber"],i={errorInfo:{},msg:""},u=s.every(function(s){var u=n(e,s,t);return u&&(i.errorInfo[s]=!0,i.msg=u),!u});return{isValid:u,error:i}}s.d(t,"b",function(){return i}),s.d(t,"a",function(){return u}),s.d(t,"c",function(){return r}),s.d(t,"d",function(){return a})},Tr24:function(e,t,s){s.d(t,"b",function(){return u}),s.d(t,"a",function(){return r});s("Fcif"),s("gLTC"),s("lCVF");var i=s("6us3");var u=(e,t)=>{var s=null==e?void 0:e.length,{s1NoAffectPrice:i,s2NoAffectPrice:u}=t;return 1===s?!i:2===s?i&&!u||!i&&u:void 0};function r(e){var{tree:t=[],multiSkuDecision:s,skuScene:u}=e;return Object(i.a)(t)}},TtQZ:function(e,t,s){s.d(t,"g",function(){return n}),s.d(t,"e",function(){return a}),s.d(t,"d",function(){return o}),s.d(t,"h",function(){return c}),s.d(t,"b",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return k}),s.d(t,"a",function(){return h});var i=s("Fcif"),u=s("xers"),r=s.n(u);function n(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var a=(e,t)=>e.find(e=>function(e,t){for(var{keys:s,values:i}=t,u=0;u<s.length;u++){if(+e[s[u]]!=+i[u])return!1}return!0}(e,t))||null,o=(e,t)=>{var{keys:s,values:i}=t;return s.reduce((t,s,u)=>{if(""!==i[s]){var r=e.find(e=>e.kS===s);if(r&&r.v){var n=r.v.find(e=>e.id===+i[u]);n&&(n.skuKeyStr=r.kS,t.push(n))}}return t},[])},c=(e,t,s)=>{if(0===e.length)return!1;var{key:u,valueId:r}=s,n=Object(i.a)({},t,{[u]:r}),a=Object.keys(n).filter(e=>""!==n[e]),o=e.filter(e=>a.every(t=>String(n[t])===String(e[t]))),c=o.reduce((e,t)=>e+=t.stockNum,0),l=o.some(e=>!0!==e.customDisableSell);return c>0&&l},l=(e,t)=>((null==e?void 0:e.keys)||[]).map((s,i)=>{var u=t.find(e=>e.kS===s),r=u.v.find(t=>t.id===e.values[i]);return{k_s:s,k:u.k,k_id:u.kId,v:null==r?void 0:r.name,v_id:null==r?void 0:r.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function k(e){var{sku:t,selectedSkuEntries:s}=e,{noneSku:i,tree:u}=t;return!(!i&&!((e,t)=>{var s=t.values.filter(Boolean);return e.length===s.length})(u,s))}function h(e,t,s){if(void 0===t&&(t={}),s&&!r()(s))return s;var i={};return e.tree.forEach(s=>{for(var u=s.kS,r=0,n=0;n<s.v.length;n++){var a=s.v[n].id;if(c(e.list,i,{key:u,valueId:a})&&(i[u]=a,r+=1),r>1){i[u]=t[u]||"",t[u]||delete i[u];break}}}),i}},URSu:function(e,t,s){Object.defineProperty(t,"__esModule",{value:!0});var i=s("bb6g"),u=i.__importDefault(s("h9bJ")),r=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,u.default)(e)?(s=i.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){s[e]=r(s[e],t[e])}),s):"object"!=typeof t||null===t?i.__assign(i.__assign({},e),t):(s=i.__assign({},e),i.__spreadArray([],Object.keys(s).concat(Object.keys(t)),!0).reduce(function(e,u){var n;return i.__assign(i.__assign({},e),((n={})[u]=r(s[u],t[u]),n))},{}));var s};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var s=e[0];return"object"!=typeof s?s:(0,u.default)(s)?i.__spreadArray([],s,!0):i.__assign({},s)}return e.reduce(function(e,t){return null==e?i.__assign(i.__assign({},e),t):"object"!=typeof e?e:r(e,t)})}},cJj0:function(e,t,s){s.d(t,"b",function(){return i}),s.d(t,"a",function(){return u});var i={QUOTA_LIMIT:0,STOCK_LIMIT:1},u="display: block; width: 100%;"},dKdR:function(e,t,s){var i,u;s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),function(e){e[e.forever=0]="forever",e[e.days=1]="days",e[e.weeks=2]="weeks",e[e.months=3]="months",e[e.order=4]="order"}(i||(i={})),function(e){e[e.quotaLimit=0]="quotaLimit",e[e.stockLimit=1]="stockLimit"}(u||(u={}));var r={0:"",1:"每天",2:"每周",3:"每月",4:"每单"};function n(e){var{buyWayText:t="购买"}=e;return t&&"string"==typeof t?[t.slice(0,1),t]:["购","购买"]}function a(e){var{singleQuota:t=-1}=e;return t&&t>0?t:-1}function o(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:i=0,quotaUnit:u="件",startSaleNum:o=1,hideQuotaText:c=!1}=e,l=[];o>1&&l.push(""+o+u+"起售");var d=a(e),[k]=n(e),h=!c&&r[i]?r[i]:"";return d>0&&t-s>=d?l.push("一次限"+k+d+u):t>0&&l.push(h+"限"+k+t+u),l.join("，")}function c(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:u=0,quotaUnit:o="件",startSaleNum:c=1,hideQuotaText:l=!1,limitType:d,action:k}=e;if("minus"===k)return c>1?"该商品"+c+o+"起售哦":"至少选择一"+o+"商品";var h=a(e),[m,S]=n(e),v=!l&&r[u]||"";if("plus"===k){if(0===d){if(h>0&&t-s>=h)return"一次最多能"+S+h+o;var f="该商品"+(u===i.order?"":"每人")+v+"限"+m+t+o;return s>0&&(f+="，\n你之前已"+S+"了"+s+o+"。"),f}return"该商品库存不足"}return""}},fSlU:function(e,t,s){s.d(t,"c",function(){return m}),s.d(t,"b",function(){return S}),s.d(t,"d",function(){return v}),s.d(t,"e",function(){return f}),s.d(t,"a",function(){return p});var i=s("Fcif"),u=s("882d"),r=s("tS13"),n=s("AGZf"),a=s("6us3"),o=s("TtQZ"),c=s("9Eee"),l=s("gLTC");function d(e){return /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(e)}function k(e){e=e.trim();var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),s=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),u=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||s||i||u}function h(e,t){var{isSkuCombSelected:s,selectedText:u,messageValues:r,birthdayVal:n,messages:a,selectedNum:o,extraData:c}=t;return new Promise((t,n)=>{var l={validate:!0,errorMsg:""};if(0===o?l.errorMsg="商品已经无法购买啦":s?s&&(l.errorMsg=function(e){for(var{messageValues:t,messages:s}=e,i=0;i<s.length;i++){var{value:u=""}=t[i]||{},r=s[i];if(""===u){if(1==+r.required)return("image"===r.type?"上传":"填写")+r.name}else{if("tel"===r.type&&!/^\d+(\.\d+)?$/.test(u))return"请填写正确的数字格式留言";if("mobile"===r.type&&!k(u))return"请输入正确的手机号";if("email"===r.type&&!d(u))return"请填写正确的邮箱";if("id_no"===r.type&&(u.length<15||u.length>18))return"请填写正确的身份证号码"}}}({messageValues:r,messages:a})):l.errorMsg=u,l.errorMsg)return l.validate=!1,n(l);var h=Object.values((null==c?void 0:c.invalidMessage)||{});return h.length?(l.validate=!1,l.errorMsg=h[0],n(l)):t(Object(i.a)({},e,{pluginsResult:null==c?void 0:c.pluginsResult}))})}function m(e,t){var{selected:s,goods:u,sku:r}=t,{skuKeyStr:n,id:a,imgUrl:l,defaultSkuImg:d}=e,k="";l&&(k=d?u.picture+"#"+a:l);var h=n?Object(i.a)({},s,{[n]:+s[n]===a?"":a}):s,m=Object(o.c)(h),S=Object(o.f)({sku:r,selectedSkuEntries:m});return{selected:h,currentImage:k,selectedSkuEntries:m,isSkuCombSelected:S,selectedSkuComb:Object(c.b)({isSkuCombSelected:S,sku:r,selectedSkuEntries:m}),selectedSkuValues:Object(o.d)(r.tree,m)}}function S(e,t){var{goods:s,sku:i,currentImage:r}=t,{type:n,id:o}=e,c={},{imageList:l,imageUrls:d}=Object(a.b)(i,s),{previewOnClickImage:k=!0}=i;if("header"===n){var h=[s.picture,...d],m=r||s.picture;c.current=h.findIndex(e=>e===m),c.urls=h}else c.urls=[...d],c.current=l.findIndex(e=>e.id===o);if(!k)return c.imageList=l,c;c.zIndex=5001,Object(u.d)(c)}function v(e,t){var{selectedNum:s,goods:i,selectedSkuComb:u,sku:r,selectedSkuValues:n}=t;Object(l.d)(s,e,i,(null==u?void 0:u.skuId)||(null==r?void 0:r.collectionId),{selectedSkuValues:n,skuTree:r.tree})}function f(e,t){var{btn:s,sku:i,goods:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:k,messageValues:m,birthdayVal:S,isSkuCombSelected:v,selectedText:f,noToast:p=!1}=e,b=t||Object(c.c)({btn:s,sku:i,goods:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:k,messageValues:m,birthdayVal:S}),{submitAction:g,skuScene:O}=b;return h({submitAction:g,skuScene:O},{selectedNum:o,extraData:k,isSkuCombSelected:v,selectedText:f,messageValues:m,birthdayVal:S,messages:(null==i?void 0:i.messages)||[]}).then(()=>Promise.resolve(b)).catch(e=>{var{validate:t,errorMsg:s}=e;return!t&&s&&(n.a.clear(),!p&&Object(n.a)({message:s,zIndex:99999})),Promise.reject({validate:t,errorMsg:s})})}function p(e,t){var{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:k,extraData:h,messageValues:m,birthdayVal:S,isSkuCombSelected:v,selectedText:p}=t;Object(l.b)(e,{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:k});var b=k.submitAction||e.submitAction;if(b===r.c.CUSTOM)return Promise.resolve({eventName:"custom"});if(b===r.c.BREAK)return Promise.reject("break");var g=Object(c.c)({btn:e,sku:s,goods:i,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:k,extraData:h,messageValues:m,birthdayVal:S});return b===r.c.SUBSCRIBE?Promise.resolve({eventName:"submit",data:g}):f({btn:e,sku:s,goods:i,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:k,extraData:h,messageValues:m,birthdayVal:S,isSkuCombSelected:v,selectedText:p},g).then(()=>Promise.resolve({eventName:"submit",data:g}))}},gLTC:function(e,t,s){s.d(t,"e",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return k}),s.d(t,"d",function(){return h}),s.d(t,"b",function(){return m}),s.d(t,"a",function(){return S});var i=s("Fcif"),u=s("ONqW"),r=s("tS13"),n=s("gBZH"),a=s("Tr24"),o=s("TtQZ"),c=Object(u.a)();function l(e){c.log({et:"view",ei:"show_price",en:"价格标签曝光",params:Object(i.a)({},e,{component:"sku"})})}function d(e){c.log({et:"click",ei:"click_price",en:"价格标签点击",params:Object(i.a)({},e,{component:"sku"})})}function k(e,t){c.log({et:"view",ei:"show_low_stock",en:"库存紧张标签曝光",params:Object(i.a)({},e,{sku_type:t,component:"sku"})})}function h(e,t,s,u,r){var n,{id:a,title:o}=s,{selectedSkuValues:l,skuTree:d}=r,k={num:t,goods_id:a,goods_name:o,sku_id:u,sku_name:(l||[]).map(e=>{var t=d.find(t=>t.v.some(t=>t.id===e.id));return{k:t.k,k_id:t.kId,k_s:t.kS,v:e.name,v_id:e.id}})};e<t?(n=k,c.log({et:"click",ei:"goods_detail_increase_goods_num",en:"商详增加商品数量",params:Object(i.a)({},n)})):e>t&&function(e){c.log({et:"click",ei:"goods_detail_decrease_goods_num",en:"商详减少商品数量",params:Object(i.a)({},e)})}(k)}function m(e,t){var{sku:s,goods:u,multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:h,selectedSkuEntries:m,event:S}=t,v=function(e,t,s){var{multiSkuDecision:u,selectedSkuComb:r,skuTree:n,selectedNum:c,selectedSkuEntries:l,event:d}=s,k={goods_id:null==t?void 0:t.id,goods_name:null==t?void 0:t.title,goods_num:c,sku_id:(null==r?void 0:r.id)||(null==r?void 0:r.skuId)||"",sku_name:[],activity_name:d.activityName};if(e.noneSku)return k;var{hotSku:h,stockHotSku:m,skuDifferentialPrice:S}=u,v=2,f=2,p=2;if(h)v=+h.s1==+(null==r?void 0:r.s1)?0:1;else if(m){var b,g=null==(b=n[n.length-1])?void 0:b.kS;f=+m[g]==+(null==r?void 0:r[g])?0:1}return S&&(Object(a.b)(n,u)?p=0:n.find(e=>e.isShowPrice)&&(p=1)),Object(i.a)({},k,{isshow_hot:v,isshow_low:f,is_show:p,sku_name:Object(o.b)(l,n)})}(s,u,{multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:h,selectedSkuEntries:m,event:S}),{skuScene:f,auth:p}=e;if(f&&v){var b,g={et:"click",params:Object(i.a)({},v,{component:"sku"})};f===r.b.BUY?g=Object(i.a)({},g,{ei:"click_order",en:"点击确认下单"}):f===r.b.ADD_CART&&(g=Object(i.a)({},g,{ei:"click_add",en:"点击确认加购"})),c.log(g),p&&p.authScene===n.a.POINTS_BUY&&(b=v,c.log({et:"click",ei:"exchange_goods_by_score",en:"积分兑换商品",params:Object(i.a)({},b)}))}}function S(e){c.log({et:"custom",ei:"birthday_relation_net_msg",en:"生日关系网祝福语",params:Object(i.a)({},e)})}},vo7y:function(e,t,s){s.r(t);var i=s("Fcif"),u=s("YeA1"),r=s("VmHG"),n=s("AGZf"),a=s("Jcb6"),o=s("42tT"),c=s("Tewj"),l=s("H856"),d=s("cEp3"),k=s("YMPe"),h=s("wj1F"),m=s("+c3U"),S=s("M+i6"),v={mixins:[o.a],data(){return this.store=Object(S.a)(this.ctx),Object(r.c)(this,["supportSkuDirectOrder","themeVars","sku"]),Object(i.a)({show:!1,sellingPointOpt:{},estimatePriceOpt:{},showPrivacyBillRulePopup:!1,display:{}},Object(r.d)(this,["supportSkuDirectOrder","themeVars","skuHeight","payBtnOpt"]))},logicData:()=>({goods:{},sku:{},event:{},skuConfig:{},pointsConfig:{},extraData:{},multiSkuDecision:{},stepperOpt:{},estimatePriceData:{}}),computed:{orderStepper(){return Object(i.a)({},this.stepperOpt,{showTitle:!1,showQuotaText:!1})}},watch:{estimatePriceData:{handler(e){var{num:t,estimatedPrice:s,showQi:i}=e;this.estimatePriceOpt={show:e.num>1,num:t,estimatedPrice:s,showQi:i}},deep:!0}},created(){Object.assign(this.ctx.data,Object(k.a)()),Object(r.b)(this,["setSkuHeight","setOrderInfo","setLockState","setOrderInfo","fetchShow","fetchShowByBookKey","createOrder","pay","setBookKey","setPrivacyBill"]),c.default.on("calculateSkuHeight",()=>{this.calculateSkuHeight()}),Object(u.b)(this,["skuConfig","pointsConfig","sellingPointOpt","estimatePriceData","multiSkuDecision","display","themeColors"]),this.unWatchSku=this.ctx.watch("sku",e=>{this.supportSkuDirectOrder&&(this.sku=e)}),Object(u.b)(this,{goodsBaseInfo:e=>{this.goods=e,Object.assign(this.ctx.data,Object(d.f)(e))}}),Object(u.d)(this,{"skuOrder:show":e=>this.onSkuOrderShow(e),onCouponChange:()=>this.fetchShow()}),this.initOrderPopup()},destroyed(){c.default.off("calculateSkuHeight"),this.unWatchSku()},methods:{initApolloConfig(){Object(m.a)().then(e=>{Object(h.o)(this.ctx,e)})},defineProcess(){this.ctx.process.define("goToOrderSubPage",l.a),this.ctx.process.define("goToPaySuccess",this.store.goToPaySuccess),this.ctx.process.define("goToPayFail",this.store.goToPayFail),this.ctx.process.define("setOrderItemNum",this.store.setOrderItemNum),this.ctx.process.define("setOrderAddress",e=>this.store.setOrderAddress(e)),this.ctx.process.define("setOrderContact",this.store.setOrderContact),this.ctx.process.define("prepareByBookKey",this.fetchShowByBookKey),this.ctx.process.define("createSkuOrder",this.createOrder),this.ctx.process.define("startSkuPay",this.pay),this.ctx.process.define("onSkuBtnPayAfterRisk",this.onSkuBtnPayAfterRisk),this.ctx.process.define("setLockState",this.setLockState),this.ctx.process.define("setSkuOrderData",this.store.setTradeData)},initOrderPopup(){this.defineProcess(),this.initApolloConfig()},onSkuOrderShow(e){this.event=e,this.show=!0,this.emitSelected()},emitPreview(e){this.ctx.event.emit("sku:preview",e)},emitNumChange(){c.default.trigger("sku:num-change",this.orderStepper.selectedNum)},emitSelected(){var e,t;this.ctx.event.emit("skuOrder:selected",{selectedSkuComb:this.selectedSkuComb,selectedSkuValues:this.selectedSkuValues,pluginsResult:null==(e=this.extraData)?void 0:e.pluginsResult});var{stepperMinLimit:s,stepperLimit:i}=this.orderStepper;this.onSkuSelected({selectedSkuComb:this.selectedSkuComb,selectedSkuValues:this.selectedSkuValues,noneSku:null==(t=this.sku)?void 0:t.noneSku,quotaLimit:{stepperMinLimit:s,stepperMaxLimit:i}})},onClose(){this.show=!1,c.default.trigger("orderSku:hide")},calculateSkuHeight(){return new Promise((e,t)=>{try{this.createSelectorQuery().select(".sku-order-container").boundingClientRect(t=>{(null==t?void 0:t.height)&&this.setSkuHeight(null==t?void 0:t.height),e(null==t?void 0:t.height)}).exec()}catch(e){t(0)}})},onSkuBtnPayAfterRisk(){this.onBtnPay(!0,_,!0)},onBtnPay(e,t,s){void 0===s&&(s=!1),this.validate().then(()=>{var{id:t,list:i=[]}=this.ctx.data.address||{},u=i.find(e=>e.id===t);if(u){var{isValid:r=!0,error:o={}}=Object(a.d)(u)||{};if(!r)return void Object(n.a)(o.msg||"请填写正确的收货信息")}if(e){Object(h.r)();var[c]=this.ctx.process.invoke("createSkuOrder",s);c.then(()=>{Object(h.q)(),this.ctx.process.invoke("startSkuPay")})}})},onSkuSelected(e){this.supportSkuDirectOrder&&(this.store.onSkuDirectOrderUpdateSku(e),null!=e&&e.selectedSkuComb?e.selectedSkuComb.id&&(this.store.setBookKey(null),this.ctx.process.invoke("setLockState",{isLocked:!0,type:"loading"}),this.validate().then(e=>{var t,{skuData:s}=e;this.store.triggerTradeSubmit({tradeData:s,activityName:null==(t=this.event)?void 0:t.activityName})})):this.store.noneSku||this.ctx.process.invoke("setLockState",{isLocked:!1}))},onOpenPopup(){this.showPrivacyBillRulePopup=!0},onClosePrivacyBillRulePopup(){this.showPrivacyBillRulePopup=!1}}},f=s("9ZMt");t.default=f.default.component(v)}})); 
 			}); 	require("packages/goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup.js");
 		__wxRoute = 'packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.js';	define("packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rZTh",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{rZTh:function(t,e,i){i.r(e);var a=i("Fcif"),s=i("5tkZ"),o={props:{value:{type:Boolean,default:!1},themeColors:{type:Object,default:()=>({})}},data:()=>({apolloConfig:null,loading:!1}),computed:{content(){if(this.apolloConfig)return{title:this.apolloConfig.title,content:this.apolloConfig.content.map(t=>Object(a.a)({},t,{text:t.text.map((e,i)=>({content:e,isSpanTag:this.isSpanTag(t.tagSpan,i),isBold:this.isBold(t.strong,i),isImageTag:this.isImageTag(t.tagImg,i),style:this.spanStyle(t.style,i),isCategory:this.isCategory(t.category,i)}))}))}}},watch:{value(t){t&&!this.content&&(this.loading=!0,Object(s.a)().then(t=>{this.apolloConfig=t}).finally(()=>{this.loading=!1}))}},methods:{onClose(){this.$emit("close")},isSpanTag:(t,e)=>t&&t.includes(e),isImageTag:(t,e)=>t&&t.includes(e),isCategory:(t,e)=>t&&t.includes(e),isBold:(t,e)=>t&&t.includes(e),spanStyle:(t,e)=>t&&t[e]||""},ud:!0},l=i("9ZMt");e.default=l.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/trade-buy-privacy-bill-local/components/PrivacyBillRulePopup.js");
 		__wxRoute = 'packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.js';	define("packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("anZ6",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{anZ6:function(e,i,s){s.r(i);var a=s("YeA1"),t=s("dBcf"),r={props:{isGoodsDetailPage:{type:Boolean,default:!1},isSkuOrder:{type:Boolean,default:!1},isOpenPrivacyWaybill:{type:Boolean,default:!1},isOrderPage:{type:Boolean,default:!1},isPayPage:{type:Boolean,default:!1},isOrderDetailPage:{type:Boolean,default:!1}},data:()=>({checked:!0,showRulePopup:!1,themeColors:{},privacyWaybill:{},PrivacyWaybillStatusEnum:t.a,display:{},orderPrivacyBillInit:!1}),computed:{isOpened(){return this.isGoodsDetailPage&&this.isSkuOrder?this.isOpenPrivacyWaybill:this.isOrderPage?this.display.isOpenPrivacyWaybill:this.isPayPage?null==(e=this.display)?void 0:e.isUsePrivacyWaybill:this.isOrderDetailPage?!!t.a[this.privacyWaybill.status]:void 0;var e},statusText(){return this.isPayPage?"已开启":this.isOrderDetailPage?t.a[this.privacyWaybill.status]:void 0},classes(){return this.isOrderPage?"order-page":this.isPayPage?"pay-page":this.isGoodsDetailPage?"goods-detail-page":this.isOrderDetailPage?"order-detail-page":""}},watch:{isOpened:{handler(e){e&&!this.orderPrivacyBillInit&&(this.isGoodsDetailPage&&this.isSkuOrder&&(this.$emit("change",!0),this.orderPrivacyBillInit=!0),this.isOrderPage&&(this.ctx.process.invoke("setOrderPrivacyBill",!0),this.orderPrivacyBillInit=!0))},immediate:!0}},created(){Object(a.b)(this,["themeColors","privacyWaybill","display"])},methods:{toggle(){this.checked=!this.checked,this.isGoodsDetailPage&&this.isSkuOrder&&this.$emit("change",this.checked),this.isOrderPage&&this.ctx.process.invoke("setOrderPrivacyBill",this.checked)},onOpenPopup(){this.isGoodsDetailPage&&this.isSkuOrder?this.$emit("openPopup"):this.showRulePopup=!0},onClosePopup(){this.showRulePopup=!1}},ud:!0},l=s("9ZMt");i.default=l.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/trade-buy-privacy-bill-local/rt/TradeBuyPrivacyBill.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.js';	define("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5Tdw",Object.assign({},require("~/v.js").modules,{"5Tdw":function(e,t,i){i.r(t);var o=i("YeA1"),s={props:{show:Boolean,item:Object,value:null,switchable:Boolean,themeColors:{type:Object,default:()=>({})},inactive:Boolean,forcePoiSelect:Boolean},data:()=>({themeTag:{}}),computed:{showPoiPrompt(){return this.forcePoiSelect&&2!==this.item.type&&!this.item.downgrade}},created(){Object(o.b)(this,["themeTag"])},methods:{onEdit(){this.$emit("edit",this.item)},onSelect(){this.$emit("select",this.item)}},ud:!0},r=i("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list-item/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.js';	define("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fWBL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ADTe:function(e,t,s){s.d(t,"a",function(){return r});var i=["country","province","city","county","community","addressDetail","address_detail","houseNumber"];function r(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:i.length,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",d=i.slice(t,s);return e[d[1]]&&e[d[1]]===e[d[2]]&&d.splice(1,1),"中国"===e[d[0]]&&d.shift(),d.filter(function(t){return e[t]}).map(function(t){return e[t]}).join(r)}},Jcb6:function(e,t,s){function i(e){e=e.trim();var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),s=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),r=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||s||i||r}function r(e){return e&&e.areaCode&&"9"===e.areaCode[0]}function d(e,t){return r(e)?t&&t.length<=20:i(t)}function a(e,t,s){var i,r=String(e[t]||"").trim();switch(t){case"userName":return r&&r.length>15?"收货姓名不能超过 15 个字":r?"":"请填写姓名";case"tel":return d(e,r)?"":"请填写正确的电话";case"areaCode":return(null!=e&&null!==(i=e.county)&&void 0!==i&&i.length||"9"===r[0])&&r?"":"请补全所在地区信息";case"addressDetail":return r?"":"请填写详细地址";case"postalCode":return r&&!/^\d{6}$/.test(r)?"邮政编码格式不正确":"";case"houseNumber":return null!=s&&s.houseNumber?r?"":"请填写门牌号":"";default:return"";}}function n(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:["userName","tel","areaCode","addressDetail","houseNumber"],i={errorInfo:{},msg:""},r=s.every(function(s){var r=a(e,s,t);return r&&(i.errorInfo[s]=!0,i.msg=r),!r});return{isValid:r,error:i}}s.d(t,"b",function(){return i}),s.d(t,"a",function(){return r}),s.d(t,"c",function(){return d}),s.d(t,"d",function(){return n})},RyxV:function(e,t,s){s.d(t,"a",function(){return d});var i=s("US/N"),r=s("Uol7");function d(e){var t=e.id?"update":"add";return Object(i.requestV2)({method:"POST",path:"/wsctrade/uic/address/".concat(t,"Address.json"),data:e,config:r.a,withCredentials:!0}).then(function(e){return e}).catch(function(e){throw e.msg=e.msg||"地址保存失败",e})}},Uol7:function(e,t,s){s.d(t,"a",function(){return i});var i={skipKdtId:!0,skipShopInfo:!0}},fWBL:function(e,t,s){s.r(t);var i=s("Fcif"),r=s("9ZMt"),d=s("AGZf"),a=s("ADTe"),n=s("RyxV"),o=s("YeA1"),c=(s("2bgu"),s("Jcb6")),u=s("Sipi"),l={props:{show:{type:Boolean,default:!1},customEventHandler:{type:Object,default:()=>({select:!1,edit:!1,add:!1})},addText:{type:String,default:"新增地址"},title:{type:String,default:"选择收货地址"},customStyle:String,overlayStyle:String},data:()=>({address:{list:[],activeList:[],inactiveList:[]},currentAddress:{},forcePoiSelect:!1,themeColors:{},switchable:!0,isRetailOrderScene:!1,kdtId:null,wechatAuthed:!1,aliAuthed:!1,isXhsWebview:!1,isShowRetailDeliveryAddress:!1,isShowForcePoiSelectAddress:!1,isHouseNumberRequired:!1}),computed:{formattedActiveList(){var{list:e=[],activeList:t=[]}=this.address||{};return this.useInactiveList?t.map(e=>Object(i.a)({},e,{name:e.userName,address:Object(a.a)(e)})):e.map(e=>Object(i.a)({},e,{name:e.userName,address:Object(a.a)(e)}))},formattedInactiveList(){var{inactiveList:e=[]}=this.address||{};return this.useInactiveList?e.map(e=>Object(i.a)({},e,{name:e.userName,address:Object(a.a)(e)})):[]},useInactiveList(){var{activeList:e=[],inactiveList:t=[]}=this.address||{};return e.length>0||t.length>0},addressId(){return this.currentAddress.id||this.address.id}},created(){Object(o.b)(this,["themeColors","address","currentAddress","forcePoiSelect","kdtId","isShowRetailDeliveryAddress","isShowForcePoiSelectAddress","retailHouseNumberRequired","isHouseNumberRequired"],{isActiveWhenBack:!0})},methods:{onClose(){this.$emit("close")},logEditAddress(e){this.ctx.logger.log({et:"click",ei:"edit_address",en:"编辑地址",params:e,si:this.ctx.data.kdtId})},logClickAddress(){this.ctx.logger.log({et:"click",ei:"click_address",en:"新增地址",si:this.ctx.data.kdtId})},logKeepAddress(e){this.ctx.logger.log({et:"custom",ei:"keep_address",en:"保存并使用",params:e,si:this.ctx.data.kdtId})},onEdit(e){var t;void 0===e&&(e={});var{edit:s,add:i}=this.customEventHandler;if(null!=(t=e)&&t.id&&s)return this.$emit("edit",e);if(i)return this.$emit("add");var d=e.id||null,a=this.ctx.lambdas.setDb({id:d,list:[...this.formattedActiveList,...this.formattedInactiveList],forcePoiSelect:this.forcePoiSelect,delta:1});null==d?this.logClickAddress():this.logEditAddress({id:d});var n=this.isShowRetailDeliveryAddress||this.isShowForcePoiSelectAddress,{isHouseNumberRequired:o}=this,c="/packages/trade-buy-subpage/order/address-edit/index?"+("dbid="+a+"&isShowRetailDeliveryAddress="+n+"&houseNumberRequired="+o);r.default.navigate({url:c,type:"navigateTo"}),this.$emit("close")},onSelect(e,t){var{select:s}=this.customEventHandler;if(s)return this.$emit("select",t);t.id!==this.address.id&&(this.ctx.process.invoke("selectAddress",t.id),this.onClose(),this.ctx.logger.log({et:"custom",ei:"trade_buy_set_address",en:"切换收货地址",pt:"trade",params:{desc:JSON.stringify(t)}}))},handleInvalidAddress(e){Object(u.d)("WECHAT_INVALID_ADDRESS",JSON.stringify(e)),this.onClose(),setTimeout(()=>{this.onEdit()},1500)},onPlatformAddressSave(e,t){return Object(c.c)(e,e.tel)?e.areaCode?(d.a.loading(),void Object(n.a)(e).then(s=>{d.a.clear();var r=e.id||s.value||s,a=Object(i.a)({},e,{id:r});this.logKeepAddress(a),this.ctx.lambdas.triggerEvent("address-save",a),this.ctx.process.invoke("updateAddressState",a),this.onClose(),"function"==typeof t&&t()}).catch(function(e){void 0===e&&(e={}),d.a.clear()})):(Object(d.a)("当前地址不完整，请重新选择地区"),void this.handleInvalidAddress(e)):(Object(d.a)("请填写正确的手机号"),void this.handleInvalidAddress(e))}},ud:!0};t.default=r.default.component(l)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/address-list/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.js';	define("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ynq4",Object.assign({},require("~/v.js").modules,{Ynq4:function(t,e,i){i.r(e);var s=i("YeA1"),o={props:{defaultTagText:{type:String,default:()=>"默认"},addText:{type:String,default:"新建联系人"},show:{type:Boolean,default:!1},title:String,customStyle:String,overlayStyle:String},data:()=>({themeColors:{},themeTag:{},contact:{list:[]}}),computed:{list(){var t,e=!1;return((null==(t=this.contact)?void 0:t.list)||[]).map(t=>(t.isDefault&&(e&&(t.isDefault=0),e=!0),t)).sort((t,e)=>e.isDefault-t.isDefault)},selectedId(){return this.contact.id}},created(){Object(s.b)(this,["themeColors","themeTag","contact"])},methods:{onEdit(t){this.$emit("edit",t)},noop(){},onSelect(t){this.$emit("select",t)},onAdd(){this.$emit("add")},onClose(){this.$emit("close")}},ud:!0},a=i("9ZMt");e.default=a.default.component(o)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/contact-list/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.js';	define("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YNa8",Object.assign({},require("~/v.js").modules,{"4GQ0":function(t,e,n){n.d(e,"a",function(){return a});var r=n("iKL5"),c=n("Uol7");function a(t){var e=getApp();return new Promise(function(n,a){e.carmen({api:"youzan.logistics.geo/1.0.0/get",data:{city:t.city,address:"".concat(t.province).concat(t.city).concat(t.county).concat(t.addressDetail)},config:c.a,method:"GET",success:function(t){var e=t.lat,c=t.lng,a=t.formattedAddress,o=Object(r.a)(c,e);n({lat:o.lat,lon:o.lng,formattedAddress:a})},fail:a})})}},"4kmb":function(t,e,n){n.r(e),n.d(e,"ADDRESS_TYPE",function(){return r}),n.d(e,"ADDRESS_SOURCE",function(){return c}),n.d(e,"ADDRESS_POI_TYPE",function(){return a});var r={INPUT:1,POI:2},c={YOUZAN:1,WECHAT:2},a={QQ:1,BAIDU:2,AMAP:3}},"7lfQ":function(t,e,n){n.d(e,"a",function(){return c});var r=n("9ZMt");e.b=function(t){return new Promise(function(e,n){r.default.$native.getSetting({success:function(c){c.authSetting[t]?e():r.default.$native.authorize({scope:t,success:e,fail:n})},fail:n})})};var c=function(t){return new Promise(function(e,n){r.default.$native.getSetting({success:function(n){n.authSetting[t]?e(!0):e(!1)},fail:n})})}},Uol7:function(t,e,n){n.d(e,"a",function(){return r});var r={skipKdtId:!0,skipShopInfo:!0}},YNa8:function(t,e,n){n.r(e);var r=n("xXNE"),c=n("YeA1"),a={name:"wechat-address",data:()=>({cloudData:{displayConfig:{isShowWechatAddress:!0}}}),created(){Object(c.b)(this,["cloudData"])},methods:{onClick(){Object(r.a)().then(t=>{this.$emit("save",t)}).catch(t=>{})}},ud:!0},o=n("9ZMt");e.default=o.default.component(a)},iKL5:function(t,e,n){n.d(e,"a",function(){return r});var r=function(t,e){var n=3e3*Math.PI/180,r=t,c=e,a=Math.sqrt(r*r+c*c)+2e-5*Math.sin(c*n),o=Math.atan2(c,r)+3e-6*Math.cos(r*n);return{lng:t=a*Math.cos(o)+.0065,lat:e=a*Math.sin(o)+.006}}},xXNE:function(t,e,n){n.d(e,"a",function(){return u});var r=n("mK0O"),c=n("7lfQ"),a=n("4kmb"),o=n("4GQ0");function i(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,r)}return n}function s(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?i(Object(n),!0).forEach(function(e){Object(r.a)(t,e,n[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}function u(){return new Promise(function(t,e){Object(c.b)("scope.address").then(function(){wx.chooseAddress({success:function(e){var n={addressDetail:String.prototype.trim.call(e.detailInfo||""),areaCode:e.nationalCode,city:e.cityName,county:e.countyName,postalCode:e.postalCode,province:e.provinceName,tel:e.telNumber,userName:e.userName,source:a.ADDRESS_SOURCE.WECHAT};Object(o.a)(n).then(function(e){t(s(s({},n),e))}).catch(function(){t(n)})},fail:function(t){"chooseAddress:cancel"!==t.errMsg&&"chooseAddress:fail cancel"!==t.errMsg&&e(t)}})}).catch(e)})}}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-goods-trade-buy-address-pre-local/widgets/wechat-address/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.js';	define("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EYHV",Object.assign({},require("~/v.js").modules,{EYHV:function(r,e,t){t.r(e);var u={props:{price:{type:Number,default:0}},computed:{priceToNum(){return+this.price},formatPrice(){var r=(this.priceToNum/100).toString().split(".");return 1===r.length?[...r,"00"]:r.length>1&&r[1]<10&&r[1].length<2?[r[0],r[1]+"0"]:r}},ud:!0},i=t("9ZMt");e.default=i.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/CapPrice.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.js';	define("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("sUB7",Object.assign({},require("~/v.js").modules,{sUB7:function(e,r,t){t.r(r);var u={props:{evaluate:{type:Array,default:()=>[]},themeColors:{type:Object,default:()=>({})}},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptEvaluate.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.js';	define("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YenP",Object.assign({},require("~/v.js").modules,{YenP:function(e,t,i){i.r(t);var r={props:{desc:{type:Object,default:()=>({})},themeColors:{type:Object,default:()=>({})}},data:()=>({timeData:{}}),computed:{text(){var e,t=null==(e=this.desc)?void 0:e.template;if(!t)return[];return t=t.split(/(\${field1}|\${field2}|\${expireTime})/g)},remianingSeconds(){var e;if(null!=(e=this.desc)&&e.expireTime)return Math.round(this.desc.expireTime-Date.now())}},methods:{onChangeTime(e){var{hours:t,minutes:i,seconds:r}=e;this.timeData={hours:t>=10?t:"0"+t,minutes:i>=10?i:"0"+i,seconds:r>=10?r:"0"+r},0===t&&0===i&&0===r&&this.$emit("close")}},ud:!0},s=i("9ZMt");t.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptExpireTip.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.js';	define("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EWYA",Object.assign({},require("~/v.js").modules,{EWYA:function(e,r,t){t.r(r);var u={props:{prompt:{type:Object,default:()=>({})},goods:{type:Array,default:()=>[]}},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/components/OrderPayPromptGoods.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.js';	define("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wSZ4",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wSZ4:function(t,e,o){o.r(e);var r=o("Fcif"),i=o("qYBx"),a=(o("2bgu"),o("GFyo")),n=o("CrLP"),s=o("OK7I"),p=o.n(s),h=o("YeA1"),m=o("PKOW"),{args:c}=i.f,d="ORDER_PAY_PROMPT",u={data:()=>({kdtId:0,prompt:{},needRequest:!0,source:"",themeColors:{},innerShow:!1,remotePrompt:{},initialShow:!1}),computed:{formatThemeColors(){var t=this.themeColors["main-bg"]||"",e=this.themeColors["vice-bg"]||"";return Object(r.a)({},this.themeColors,{"main-bg":"string"==typeof t?t:"linear-gradient(to right, "+t.start+", "+t.end+")","vice-bg":"string"==typeof e?e:"linear-gradient(to right, "+e.start+", "+e.end+")"})},promptData(){return this.needRequest?this.remotePrompt:this.prompt}},watch:{innerShow(t){t&&!this.initialShow&&(this.initialShow=!0)}},async created(){var t=await Object(a.c)("order-pay-prompt-popup");Object(h.b)(this,["kdtId","needRequest","source","themeColors"]),Object(h.d)(this,{open:()=>{null!=t&&t.data?this.ctx.event.emit("stateChange",{name:d,state:"CLOSE"}):this.showPopup()},close:()=>{this.onClose()}}),this.unwatchPrompt=this.ctx.watch("prompt",t=>{this.prompt=t}),this.ctx.event.emit("stateChange",{name:d,state:"READY",skip:t||!1})},destroyed(){this.unwatchShow&&this.unwatchShow(),this.unwatchPrompt&&this.unwatchPrompt()},methods:{log(t){var e,o={banner_id:this.getBannerId(),order_no:this.promptData.orderNo,popup_type:null==(e=this.promptData.descTemplate)?void 0:e.popupType,component:"pending_payment_popup"},r={view:{et:"view",ei:"component_view",en:"组件曝光",params:o},topay:{et:"click",ei:"pay_click",en:"去支付点击",params:o},cancel:{et:"click",ei:"temporarily_abandon_click",en:"点击暂时放弃",params:o}};this.ctx.logger.log(r[t])},getBannerId(t){void 0===t&&(t=0);var e=p()(8);return this.ctx.logger.getSpm()+"~pending_payment_popup~"+t+"~"+e},toPay(){this.log("topay"),Object(m.f)({pageType:m.b.PAY,query:{orderNo:this.promptData.orderNo,banner_id:this.getBannerId()}})},onOpen(){this.log("view"),this.innerShow=!0,Object(a.g)("order-pay-prompt-popup",!0),this.ctx.event.emit("stateChange",{name:d,state:"OPEN"})},onClose(){this.log("cancel"),this.innerShow=!1,this.ctx.event.emit("stateChange",{name:d,state:"CLOSE"})},getOrderPayPrompt(){var t=this;n.a.getOrderPayPrompt({kdtId:this.kdtId,source:this.source}).then(function(e){void 0===e&&(e={}),t.remotePrompt=e,e.popup?t.onOpen():(Object(a.g)("order-pay-prompt-popup",!0),t.log("view"),t.ctx.event.emit("stateChange",{name:d,state:"CLOSE"}))})},showPopup(){this.needRequest?this.getOrderPayPrompt():this.onOpen()}},ud:!0},g=o("9ZMt");e.default=g.default.component(u)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-order-pay-prompt-popup-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.js';	define("packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jH6j",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{jH6j:function(t,e,i){i.r(e);var o=i("87Y/"),a=i.n(o),n={coupon:"优惠券",points:"积分",stock:"库存紧张",praise:"好评数",evaluationTag:"评价标签",sales:"销量",activity:"活动",discount:"优惠金额"},r=getApp(),s={props:{show:{type:Boolean},displayData:{type:Object},themeColors:{type:Object}},data:()=>({couponValueStyle:"",type:"",hint:"",coupon:{},hasCoupon:!1,tags:[],format:{},initialShow:!1,tagBgColor:"",mainColor:"",mainBg:"",mainText:""}),watch:{show(t){if(this.couponValueStyle="",this.loading=!0,!t)return null;!this.initialShow&&(this.initialShow=!0),setTimeout(()=>{this.computeFontSize(),this.logDialogShow()},500)},displayData(t){var{content:e={}}=t||{},{type:i="",hint:o="",trackType:a}=e,{coupon:n,tags:r,format:s}=e;n=n||{},s=s||{},r=r||[],this.trackType=a,this.type=i,this.hint=o,this.coupon=n,this.hasCoupon=!!n&&Object.keys(n).length>0,this.tags=r,this.format=s},themeColors(t){this.setStyle(t)}},mounted(){this.setStyle(this.themeColors)},methods:{setStyle(t){void 0===t&&(t={});var{general:e=""}=t,i=t["main-text"];if(e){var o=a()(e);this.tagBgColor="rgba("+o[0]+", "+o[1]+", "+o[2]+", .1)",this.mainColor="color: "+e+"!important;",this.mainBg=e}this.mainText="color: "+i,this.maxWidth=80,this.maxFontSize=34,this.minFontSize=16},logDialogShow(){var t=this.displayData||{},{content:e={}}=t,{trackType:i}=e;r.logger&&r.logger.log({et:"view",ei:"continuepay_show",en:"下单挽留弹窗展示",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:n[i]}})},async computeFontSize(){var{content:{type:t,coupon:e}}=this.displayData;if("COUPON"===t){var{valueDesc:i,unitDesc:o}=e||{},a=await this.getBoundingClientRectWidth(".order-keep__coupon--price"),n=await this.getBoundingClientRectWidth(".order-keep__coupon--unit"),r=(this.maxWidth-n)/a,s=0;if(r<1){var l=Math.trunc(r*this.maxFontSize);s=Math.max(l,this.minFontSize)}else{var h=null==o||""===o;i&&i.length>3&&h&&(s=20)}s&&(this.couponValueStyle="font-size: "+s+"px!important;")}this.loading=!1},getBoundingClientRectWidth(t){return new Promise(e=>{this.createSelectorQuery().select(t).boundingClientRect(t=>{e((t||{}).width||0)}).exec()})},onClose(){var t=this.displayData||{};r.logger&&r.logger.log({et:"click",ei:"continuepay_clickcancel",en:"下单挽留弹窗点击取消支付",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:n[this.trackType]}}),this.triggerEvent("close")},onConfirm(){var t=this.displayData||{};r.logger&&r.logger.log({et:"click",ei:"continuepay_clickcontinue",en:"下单挽留弹窗点击继续支付",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:n[this.trackType]}}),this.triggerEvent("confirm")}},ud:!0},l=i("9ZMt");e.default=l.default.component(s)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep-dialog/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.js';	define("packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("afEr",Object.assign({},require("~/v.js").modules,{afEr:function(e,r,o){o.r(r);var s=o("YeA1"),a=o("PKOW"),d={data:()=>({showOrderkeep:!1,displayData:{},orderData:{},themeColors:{}}),created(){Object(s.b)(this,["displayData","orderData","themeColors"]),Object(s.d)(this,{openOrderKeep:()=>{this.showOrderkeep=!0},closeOrderKeep:()=>this.onClose})},methods:{onClose(){this.showOrderkeep=!1},onConfirm(){this.onClose();var e,{bookKey:r,addressId:o,orderFrom:s,orderNo:d,bookKey:t}=this.orderData||{};d?(e={addressId:o,orderFrom:s,orderNo:d,prevBookKey:t},Object(a.f)({pageType:a.b.PAY,query:e})):(e={addressId:o,orderFrom:s,bookKey:r},this.ctx.process.invoke("navigateToTradeBuy",{navigateParams:e}))}},ud:!0},t=o("9ZMt");r.default=t.default.component(d)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/order-keep/rt/index.js");
 		__wxRoute = 'packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.js';	define("packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xXco",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{Dksy:function(e,t,r){r.d(t,"a",function(){return a});var a={GOODS_SOLDOUT:[101910001,101910002,101910003],RECEIVER_NEED_REALNAME:101304026,LIMIT_ORDER:[101302001,101302002,429],ASYNC_ORDER:102901001,BILL_EXCEPTION_UNSAFTY:101358005,BILL_EXCEPTION_UNSAFTY_REVIEW:101358006,DELIVERY_ERROR:[101305007,101305073,101305009]}},xXco:function(e,t,r){r.r(t);var a=r("+I+c"),s=r("Fcif"),i=r("US/N"),o=r("AGZf"),n=r("NbSj"),d=r("taYb"),c=r("YeA1"),h=r("R+y9"),E=r("8/pr"),O=r("Dksy"),u=["useCustomLoading"],l={useNewCoupon:!0,useVersion2:!0,isOptimalSolution:!0,disableStoredDiscount:!0,usePointDeduction:!1,isNewMemberFlow:!0},f={data:()=>({orderCreationInfo:{},createParam:{},orderCreatedData:{},prepareData:{},confirmData:{},lastAddressId:0}),watch:{prepareData(e){this.setOrderInfoByPrepare(e),this.ctx.data.prepareData=e},orderCreatedData(e){this.ctx.data.orderCreatedData=e},confirmData(e){this.ctx.data.confirmData=e}},created(){this.initProcesses(),Object(c.b)(this,{kdtId:e=>{Object(i.setRequestDep)({kdtId:e})}}),Object(c.d)(this,{"sku:valid-fail":()=>this.clearOrderData()})},methods:{showLoading(e){void 0===e&&(e=!1),!e&&o.a.loading({forbidClick:!0,ref:this.$refs["order-core-toast"]})},clearLoading(){o.a.clear()},clearOrderData(){this.prepareData={},this.confirmData={},this.createParam={},this.orderCreatedData={}},initProcesses(){this.ctx.process.define("fetchShowByBookKey",this.FETCH_SHOW_BY_BOOK_KEY.bind(this)),this.ctx.process.define("fetchShow",this.FETCH_SHOW.bind(this)),this.ctx.process.define("createOrder",this.CREATE_ORDER.bind(this)),this.ctx.process.define("clearOrderData",this.clearOrderData),this.ctx.process.define("setOrderInfo",async e=>{var{setter:t,invoker:r}=e;if(t&&r&&"function"==typeof t&&"string"==typeof r)try{var a=await t(this.orderCreationInfo);this.orderCreationInfo=a}catch(e){}}),this.ctx.process.define("setLastAddressId",e=>{this.lastAddressId=e})},async init(e){var t,r,{orderFrom:a="",addressId:s}=e,i={bookKey:e.bookKey||e.book_key,addressId:s,usePointDeduction:null==(t=this.ctx.data.state)||null==(r=t.pointDeduction)?void 0:r.isUse,useVersion2:!0,useNewCoupon:!0,useOrderKeep:!0,isOptimalSolution:!0};this.FETCH_SHOW_BY_BOOK_KEY(i)},setOrderInfoByPrepare(e){var{orderCreation:t={},address:{id:r=-1,list:a=[]}={}}=e,i=a.find(e=>e.id===r),o=Object(s.a)({usePayAsset:{}},t,{delivery:Object(s.a)({},t.delivery,i&&{address:i}),source:Object(s.a)({},t.source,{platform:"wxvideo_fastbuy",orderMark:"wx_shop"}),first:!1,cloudOrderExt:{extension:{}},bookKeyCloudExtension:{umpExt:""},extensions:this.getExtensionsParam()});this.orderCreationInfo=o},getCreateParam(e){var{tradeConfirmation:t={},orderCreation:r={},version:a}=this.prepareData,{orderPayment:i={}}=t,{extensions:o}=r,n=this.getExtensionsParam(e),d=Object(s.a)({confirmTotalPrice:i.realPay},this.orderCreationInfo,{version:a,newCouponProcess:!0,asyncOrder:!1,extensions:Object(s.a)({},o,n),cloudOrderExt:{extension:{}}});return d=Object(h.a)(d),this.createParam=d,d},getExtensionsParam(e){var t,r,a=Object(s.a)({},(null==(t=this.orderCreationInfo)?void 0:t.extensions)||{},{IS_OPTIMAL_SOLUTION:"true",NEW_MEMBER_FLOW:"true",IS_SELECT_PRESENT:"0",SELECTED_PRESENTS:"[]",CONFIRM_TRADE_RISK_DIALOG:JSON.stringify(e),TRADE_PAGE_TYPE:"SKU_ORDER_PAGE"}),i=getApp().logger.getGlobal()||{},o=i.context||{},n=i.env||{},d=o.weapp_version,c=n.version+"-"+d;try{r=JSON.parse(a.BIZ_ORDER_ATTRIBUTE||"{}")}catch(e){return a}return r=Object(s.a)({},r,{APP_VERSION:c}),a.BIZ_ORDER_ATTRIBUTE=JSON.stringify(r),a},FETCH_SHOW_BY_BOOK_KEY(e){var t=e||{},{useCustomLoading:r}=t,o=Object(a.a)(t,u);return this.showLoading(r),Object(i.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/prepare-by-book-key.json",data:Object(s.a)({},l,o,this.lastAddressId&&{addressId:this.lastAddressId}),withCredentials:!0}).then(e=>(this.prepareData=e,this.clearLoading(),e)).catch(e=>{throw this.ctx.event.emit("onFetchByBookKeyFailed",e),this.clearLoading(),this.ErrorHandler(e,"获取订单信息失败，请重试"),e})},FETCH_SHOW(e){var{useCustomLoading:t}=e||{};return this.showLoading(t),Object(i.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/confirm.json",method:"POST",data:d.a.toCamelCase(this.orderCreationInfo),withCredentials:!0}).then(async e=>(this.confirmData=e,this.clearLoading(),e)).catch(e=>{throw this.clearLoading(),this.ErrorHandler(e,"订单信息更新失败，请刷新重试"),e})},CREATE_ORDER(e){var{useCustomLoading:t,confirmRisk:r=!0}=e||{};this.showLoading(t);var a=this.getCreateParam(r);return Object(i.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/v2/bill-fast.json",method:"POST",data:a,withCredentials:!0}).then(e=>(this.orderCreatedData=e,this.ctx.data.orderCreatedData=e,Object(E.a)(this.ctx,e),this.clearLoading(),e)).catch(async e=>{this.clearLoading();var t=this.ctx.process.invokePipe("hook:afterCreateOrderError",{error:e,payload:a});throw t?await t.then(()=>{this.ErrorHandler(e,"订单生成失败，请重试")}):this.ErrorHandler(e,"订单生成失败，请重试"),e})},ErrorHandler(e,t){var r=+e.code,a=e.msg||e.message||t||"发生错误, code: "+r;O.a.BILL_EXCEPTION_UNSAFTY_REVIEW!==r?Object(o.a)({message:a,ref:this.$refs["order-core-toast"]}):n.a.confirm({message:a,showCancelButton:!0,cancelButtonText:"取消下单",confirmButtonText:"继续下单"}).then(()=>{this.ctx.process.invoke("onSkuBtnPayAfterRisk")}).catch(()=>{})}},ud:!0},_=r("9ZMt");t.default=_.default.component(f)}})); 
 			}); 	require("packages/goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main.js");
 		__wxRoute = 'packages/goods-minor/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-minor/index.js';	define("packages/goods-minor/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Page({}) 
 			}); 	require("packages/goods-minor/index.js");
 	