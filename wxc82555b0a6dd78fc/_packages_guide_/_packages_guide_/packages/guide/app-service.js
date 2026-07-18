/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx29=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx29:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx29 || [];
function gz$gwx29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_1
__WXML_GLOBAL__.ops_cached.$gwx29_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_1
}
function gz$gwx29_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_2)return __WXML_GLOBAL__.ops_cached.$gwx29_2
__WXML_GLOBAL__.ops_cached.$gwx29_2=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx29_2);return __WXML_GLOBAL__.ops_cached.$gwx29_2
}
function gz$gwx29_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_3)return __WXML_GLOBAL__.ops_cached.$gwx29_3
__WXML_GLOBAL__.ops_cached.$gwx29_3=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx29_3);return __WXML_GLOBAL__.ops_cached.$gwx29_3
}
function gz$gwx29_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_4)return __WXML_GLOBAL__.ops_cached.$gwx29_4
__WXML_GLOBAL__.ops_cached.$gwx29_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_4);return __WXML_GLOBAL__.ops_cached.$gwx29_4
}
function gz$gwx29_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_5)return __WXML_GLOBAL__.ops_cached.$gwx29_5
__WXML_GLOBAL__.ops_cached.$gwx29_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_5);return __WXML_GLOBAL__.ops_cached.$gwx29_5
}
function gz$gwx29_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_6)return __WXML_GLOBAL__.ops_cached.$gwx29_6
__WXML_GLOBAL__.ops_cached.$gwx29_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'image']],[[8],'round',[[7],[3,'round']]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]],[[8],'radius',[[7],[3,'radius']]]]]])
Z([[2,'!'],[[7],[3,'error']]])
Z([[2,'&&'],[[7],[3,'loading']],[[7],[3,'showLoading']]])
Z([3,'loading-class van-image__loading'])
Z([[7],[3,'useLoadingSlot']])
Z([3,'loading'])
Z([1,true])
Z([3,'van-image__loading-icon'])
Z([3,'photo'])
Z([[2,'&&'],[[7],[3,'error']],[[7],[3,'showError']]])
Z([3,'error-class van-image__error'])
Z([[7],[3,'useErrorSlot']])
Z([3,'error'])
Z(z[8])
Z([3,'van-image__error-icon'])
Z([3,'photo-fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_6);return __WXML_GLOBAL__.ops_cached.$gwx29_6
}
function gz$gwx29_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_7)return __WXML_GLOBAL__.ops_cached.$gwx29_7
__WXML_GLOBAL__.ops_cached.$gwx29_7=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx29_7);return __WXML_GLOBAL__.ops_cached.$gwx29_7
}
function gz$gwx29_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_8)return __WXML_GLOBAL__.ops_cached.$gwx29_8
__WXML_GLOBAL__.ops_cached.$gwx29_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_8);return __WXML_GLOBAL__.ops_cached.$gwx29_8
}
function gz$gwx29_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_9)return __WXML_GLOBAL__.ops_cached.$gwx29_9
__WXML_GLOBAL__.ops_cached.$gwx29_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_9);return __WXML_GLOBAL__.ops_cached.$gwx29_9
}
function gz$gwx29_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_10)return __WXML_GLOBAL__.ops_cached.$gwx29_10
__WXML_GLOBAL__.ops_cached.$gwx29_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-uploader__wrapper'])
Z([[7],[3,'lists']])
Z([3,'index'])
Z([[7],[3,'previewImage']])
Z([3,'onClickPreview'])
Z([3,'van-uploader__preview'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isImage']])
Z([[6],[[7],[3,'item']],[3,'isVideo']])
Z([1,true])
Z([3,'onPreviewFile'])
Z([3,'van-uploader__file'])
Z(z[6])
Z([[12],[[6],[[7],[3,'computed']],[3,'sizeStyle']],[[5],[[8],'previewSize',[[7],[3,'previewSize']]]]])
Z([3,'van-uploader__file-icon'])
Z([3,'description'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']]])
Z([3,'van-uploader__mask'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']])
Z([3,'van-uploader__mask-icon'])
Z([3,'close'])
Z(z[9])
Z([3,'van-uploader__loading'])
Z([[6],[[7],[3,'item']],[3,'message']])
Z([[2,'&&'],[[7],[3,'deletable']],[[6],[[7],[3,'item']],[3,'deletable']]])
Z([3,'deleteItem'])
Z([3,'van-uploader__preview-delete'])
Z(z[6])
Z([3,'van-uploader__preview-delete-icon'])
Z([3,'cross'])
Z([[7],[3,'isInCount']])
Z([3,'startUpload'])
Z([3,'van-uploader__slot'])
Z([[7],[3,'showUpload']])
Z(z[31])
Z([a,[3,'van-uploader__upload '],[[2,'?:'],[[7],[3,'disabled']],[1,'van-uploader__upload--disabled'],[1,'']]])
Z(z[13])
Z([3,'van-uploader__upload-icon'])
Z([[7],[3,'uploadIcon']])
Z([[7],[3,'uploadText']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_10);return __WXML_GLOBAL__.ops_cached.$gwx29_10
}
function gz$gwx29_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_11)return __WXML_GLOBAL__.ops_cached.$gwx29_11
__WXML_GLOBAL__.ops_cached.$gwx29_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_11);return __WXML_GLOBAL__.ops_cached.$gwx29_11
}
function gz$gwx29_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_12)return __WXML_GLOBAL__.ops_cached.$gwx29_12
__WXML_GLOBAL__.ops_cached.$gwx29_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sendStopLogger'])
Z(z[0])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([3,'capVideo'])
Z([[7],[3,'poster']])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_12);return __WXML_GLOBAL__.ops_cached.$gwx29_12
}
function gz$gwx29_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_13)return __WXML_GLOBAL__.ops_cached.$gwx29_13
__WXML_GLOBAL__.ops_cached.$gwx29_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'goodDetail']],[3,'profit']]],[1,'guide-good-base-info has-cube-btn'],[1,'guide-good-base-info']])
Z([3,'to-good-detail'])
Z([[6],[[7],[3,'goodDetail']],[3,'weappUrl']])
Z([[7],[3,'goodsImgUrl']])
Z([3,'guide-good-base-info__content'])
Z([[6],[[7],[3,'goodDetail']],[3,'activityName']])
Z([3,'activity-tag'])
Z([3,'#fbeaea'])
Z([3,'#d42f15'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'goodDetail']],[3,'originPriceStr']]]])
Z([[2,'!'],[[6],[[7],[3,'goodDetail']],[3,'profit']]])
Z([3,'updateShareInfo'])
Z([1,true])
Z([3,'show'])
Z([[7],[3,'goodsInfoForCube']])
Z([1,false])
Z(z[12])
Z([3,'guide_promote_goods'])
Z(z[12])
Z(z[12])
Z([3,'logCubeClick'])
Z([3,'share-btn'])
Z([3,'#ff720d'])
Z([3,'https://b.yzcdn.cn/salesman/image/share.png'])
Z(z[12])
Z([3,'small'])
Z([3,'icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_13);return __WXML_GLOBAL__.ops_cached.$gwx29_13
}
function gz$gwx29_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_14)return __WXML_GLOBAL__.ops_cached.$gwx29_14
__WXML_GLOBAL__.ops_cached.$gwx29_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'goodDetail']],[3,'profit']],[1,0]])
Z([3,'guide-good-commission-info'])
Z([3,'updateShareInfo'])
Z([3,'cube-wrapper'])
Z([1,true])
Z([3,'show'])
Z([[7],[3,'goodsInfoForCube']])
Z([1,false])
Z(z[4])
Z([3,'guide_promote_goods'])
Z(z[4])
Z(z[4])
Z([3,'logCubeClick'])
Z([3,'share-btn'])
Z([3,'#ff720d'])
Z([3,'https://b.yzcdn.cn/salesman/image/share.png'])
Z(z[4])
Z([3,'small'])
Z([3,'icon'])
Z([[7],[3,'commissionDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_14);return __WXML_GLOBAL__.ops_cached.$gwx29_14
}
function gz$gwx29_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_15)return __WXML_GLOBAL__.ops_cached.$gwx29_15
__WXML_GLOBAL__.ops_cached.$gwx29_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'guide-good-item'])
Z([3,'handlePromoteBtnClickLog'])
Z([3,'updateShareInfo'])
Z([[7],[3,'goodDetail']])
Z([[7],[3,'goodsInfoForCube']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx29_15);return __WXML_GLOBAL__.ops_cached.$gwx29_15
}
function gz$gwx29_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_16)return __WXML_GLOBAL__.ops_cached.$gwx29_16
__WXML_GLOBAL__.ops_cached.$gwx29_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'guide-promote-goods-list'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'goodsList']],[3,'length']]]])
Z([3,'goodDetail'])
Z([[7],[3,'goodsList']])
Z([3,'index'])
Z([3,'handlePromoteBtnClickLog'])
Z([3,'updateShareInfo'])
Z([[7],[3,'index']])
Z([[7],[3,'goodDetail']])
Z([[7],[3,'finished']])
Z([[7],[3,'loading']])
Z([3,'spinner'])
Z([[7],[3,'failed']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'failed']]]],[[2,'==='],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([3,'https://b.yzcdn.cn/images/salesman/center/icons/no_order.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_16);return __WXML_GLOBAL__.ops_cached.$gwx29_16
}
function gz$gwx29_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_17)return __WXML_GLOBAL__.ops_cached.$gwx29_17
__WXML_GLOBAL__.ops_cached.$gwx29_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'active']])
Z([3,'handleTabClick'])
Z([3,'#f5f5f5'])
Z([3,'0'])
Z([3,'89'])
Z([1,true])
Z([3,'5'])
Z([3,'activity-tab'])
Z([3,'100'])
Z([3,'index'])
Z([[7],[3,'activityTypeTabs']])
Z([3,'title'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[1,'color:#ff720d'],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_17);return __WXML_GLOBAL__.ops_cached.$gwx29_17
}
function gz$gwx29_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_18)return __WXML_GLOBAL__.ops_cached.$gwx29_18
__WXML_GLOBAL__.ops_cached.$gwx29_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#f5f5f5'])
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z(z[0])
Z([3,'guide-promote-goods-container'])
Z([3,'#fff'])
Z([3,'handleSearch'])
Z([3,'guide-goods-search'])
Z([3,'输入商品名称、条码/编码查询'])
Z([3,'round'])
Z([[2,'!'],[[2,'!'],[[7],[3,'keywords']]]])
Z([1,true])
Z([[7],[3,'keywords']])
Z([[2,'!'],[[7],[3,'keywords']]])
Z([3,'scanBarCode'])
Z([3,'search-box-right-area'])
Z([3,'right-icon'])
Z([3,'scan'])
Z([[7],[3,'active']])
Z([3,'handleTabClick'])
Z([1,false])
Z([a,[3,'guide-goods-tabs '],[[2,'?:'],[[7],[3,'showCommission']],[1,''],[1,'no-show-commission']]])
Z([3,'0'])
Z([3,'46'])
Z(z[10])
Z([3,'5'])
Z([a,[3,'active-tab '],[[7],[3,'sortType']]])
Z([3,'biz-type-tab'])
Z([3,'100'])
Z([3,'index'])
Z([[7],[3,'promoteGoodsTabs']])
Z([3,'title'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[1,'color:#ff720d'],[1,'']])
Z([[7],[3,'showUmpTabs']])
Z([[7],[3,'umpActive']])
Z([3,'handleActivityTypeChange'])
Z([3,'guide-activity-type-tabs'])
Z([3,'handlePromoteBtnClickLog'])
Z([3,'reFetchList'])
Z([3,'updateShareInfo'])
Z([[7],[3,'failed']])
Z([[7],[3,'finished']])
Z([[7],[3,'goodsList']])
Z([[7],[3,'loading']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_18);return __WXML_GLOBAL__.ops_cached.$gwx29_18
}
function gz$gwx29_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_19)return __WXML_GLOBAL__.ops_cached.$gwx29_19
__WXML_GLOBAL__.ops_cached.$gwx29_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'*this'])
Z([3,'toVisitHistoryList'])
Z([a,[3,'flex-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'subPath']],[1,'card-link'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'order']],[1,'order']])
Z([[6],[[7],[3,'item']],[3,'subPath']])
Z([3,'data-overview-arrow'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_19);return __WXML_GLOBAL__.ops_cached.$gwx29_19
}
function gz$gwx29_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_20)return __WXML_GLOBAL__.ops_cached.$gwx29_20
__WXML_GLOBAL__.ops_cached.$gwx29_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'material-wrap'])
Z([[6],[[7],[3,'photoList']],[3,'length']])
Z([[6],[[7],[3,'link']],[3,'linkUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_20);return __WXML_GLOBAL__.ops_cached.$gwx29_20
}
function gz$gwx29_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_21)return __WXML_GLOBAL__.ops_cached.$gwx29_21
__WXML_GLOBAL__.ops_cached.$gwx29_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-card-wrapper'])
Z([3,'task-detail'])
Z([[6],[[7],[3,'taskDetail']],[3,'urge']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'overviewData']])
Z([[7],[3,'showMax']])
Z([[7],[3,'taskDefineNo']])
Z([[7],[3,'taskNo']])
Z([[7],[3,'showToggle']])
Z([3,'toggleMoreData'])
Z([3,'task-detail-more'])
Z([[7],[3,'showMore']])
Z([3,'arrow-up'])
Z([1,true])
Z([3,'arrow-down'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_21);return __WXML_GLOBAL__.ops_cached.$gwx29_21
}
function gz$gwx29_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_22)return __WXML_GLOBAL__.ops_cached.$gwx29_22
__WXML_GLOBAL__.ops_cached.$gwx29_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'overviewData']])
Z([[7],[3,'taskDefineNo']])
Z([[7],[3,'taskDetail']])
Z([[7],[3,'taskNo']])
Z([3,'moments-task-content'])
Z(z[4])
Z([3,'task-btn-group'])
Z([[7],[3,'showWxWorkSendBtn']])
Z([3,'sendWxWork'])
Z([1,true])
Z([3,'send-wxwork-moment-task'])
Z([3,'#FF720D'])
Z([[7],[3,'disableSendBtn']])
Z(z[11])
Z(z[11])
Z([3,'small'])
Z([[7],[3,'wxWorkSent']])
Z([[7],[3,'showWeChatSendBtn']])
Z([3,'sendWeChat'])
Z(z[11])
Z([3,'send-wechat-moment-task'])
Z(z[13])
Z(z[14])
Z(z[11])
Z(z[11])
Z(z[17])
Z([[7],[3,'weChatSent']])
Z([[2,'&&'],[[7],[3,'weChatSent']],[[7],[3,'needUploadScreenshot']]])
Z([3,'reUpload'])
Z([3,'tip-content'])
Z([3,'arrow'])
Z([[2,'&&'],[[7],[3,'showPopover']],[[7],[3,'needUploadScreenshot']]])
Z([3,'image'])
Z([3,'onAfterRead'])
Z([3,'handleFileOversize'])
Z([[2,'*'],[[2,'*'],[1,10],[1,1024]],[1,1024]])
Z(z[32])
Z([3,'handleClose'])
Z([3,'bottom'])
Z([[7],[3,'showSaveTip']])
Z([3,'closeQWTipDialog'])
Z([3,'getUserInfo'])
Z([3,'qw-tip-dialog'])
Z(z[13])
Z([3,'知道了'])
Z([[7],[3,'showQWTipDialog']])
Z(z[11])
Z([3,'van-dialog'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_22);return __WXML_GLOBAL__.ops_cached.$gwx29_22
}
function gz$gwx29_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_23)return __WXML_GLOBAL__.ops_cached.$gwx29_23
__WXML_GLOBAL__.ops_cached.$gwx29_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'confirm-feedback'])
Z([[7],[3,'needUploadScreenshot']])
Z([3,'image'])
Z([3,'onAfterRead'])
Z([3,'onUploadDelete'])
Z([3,'handleFileOversize'])
Z([[2,'!'],[[7],[3,'done']]])
Z([[7],[3,'disabled']])
Z([[7],[3,'fileList']])
Z([3,'aspectFit'])
Z([3,'1'])
Z([[2,'*'],[[2,'*'],[1,10],[1,1024]],[1,1024]])
Z([1,true])
Z(z[6])
Z([3,'copy-divider'])
Z([3,'margin: 8px 0 16px;'])
Z([3,'disabled'])
Z([3,'confirmSubmit'])
Z(z[12])
Z([3,'copy-button'])
Z([3,'linear-gradient(120deg, #FFAA1E, #FF720D)'])
Z([3,'height: 36px; font-size: 14px;'])
Z(z[12])
Z([3,'large'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_23);return __WXML_GLOBAL__.ops_cached.$gwx29_23
}
function gz$gwx29_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_24)return __WXML_GLOBAL__.ops_cached.$gwx29_24
__WXML_GLOBAL__.ops_cached.$gwx29_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'moments-image-list'])
Z([[6],[[7],[3,'encodedImages']],[3,'length']])
Z([[2,'!'],[[7],[3,'finished']]])
Z([3,'copy-divider'])
Z([3,'margin: 0;'])
Z([3,'disabled'])
Z([3,'nextCheck'])
Z([1,true])
Z([3,'copy-button'])
Z([3,'#ff720d'])
Z([3,'border: 0; font-size: 14px;'])
Z(z[7])
Z([3,'large'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_24);return __WXML_GLOBAL__.ops_cached.$gwx29_24
}
function gz$gwx29_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_25)return __WXML_GLOBAL__.ops_cached.$gwx29_25
__WXML_GLOBAL__.ops_cached.$gwx29_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'process-block '],[[2,'?:'],[[7],[3,'disabled']],[1,'disabled'],[1,'']]])
Z([3,'changeExpand'])
Z([a,[3,'step-title '],z[0][2],[3,' '],[[2,'?:'],[[7],[3,'finished']],[1,'finished'],[1,'']]])
Z([[7],[3,'finished']])
Z([[2,'&&'],[[7],[3,'finished']],[[7],[3,'showArrow']]])
Z([3,'#848587'])
Z([[2,'?:'],[[7],[3,'expand']],[1,'arrow-up'],[1,'arrow-down']])
Z([3,'18'])
Z([3,'float: right'])
Z([[2,'&&'],[[7],[3,'showTextLinkCopy']],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]],[[7],[3,'expand']]]])
Z([3,'handleNextStep'])
Z([[7],[3,'disabled']])
Z(z[3])
Z([[7],[3,'step']])
Z([[7],[3,'taskDefineNo']])
Z([[2,'&&'],[[7],[3,'showMomentsImageList']],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]],[[7],[3,'expand']]]])
Z(z[10])
Z([3,'updateRenderFlag'])
Z(z[11])
Z([[7],[3,'done']])
Z(z[3])
Z([[7],[3,'momentsImageListRendered']])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[7],[3,'showSendMomentsTask']],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]],[[7],[3,'expand']]]])
Z(z[10])
Z(z[11])
Z(z[19])
Z(z[3])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[7],[3,'showConfirmUpload']],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]],[[7],[3,'expand']]]])
Z(z[10])
Z(z[11])
Z(z[19])
Z(z[3])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx29_25);return __WXML_GLOBAL__.ops_cached.$gwx29_25
}
function gz$gwx29_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_26)return __WXML_GLOBAL__.ops_cached.$gwx29_26
__WXML_GLOBAL__.ops_cached.$gwx29_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'finished']]])
Z([3,'send-moments-task'])
Z([3,'copy-divider'])
Z([3,'margin: 0;'])
Z([3,'disabled'])
Z([3,'nextCheck'])
Z([1,true])
Z([3,'copy-button'])
Z([3,'#ff720d'])
Z([3,'border: 0; font-size: 14px;'])
Z(z[6])
Z([3,'large'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_26);return __WXML_GLOBAL__.ops_cached.$gwx29_26
}
function gz$gwx29_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_27)return __WXML_GLOBAL__.ops_cached.$gwx29_27
__WXML_GLOBAL__.ops_cached.$gwx29_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'text-link-copy'])
Z([[7],[3,'materialData']])
Z([3,'nextCheck'])
Z([[7],[3,'disabled']])
Z([1,true])
Z([3,'copy-button'])
Z([3,'#ff720d'])
Z([3,'border: 0; font-size: 14px;'])
Z(z[4])
Z([3,'large'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_27);return __WXML_GLOBAL__.ops_cached.$gwx29_27
}
function gz$gwx29_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_28)return __WXML_GLOBAL__.ops_cached.$gwx29_28
__WXML_GLOBAL__.ops_cached.$gwx29_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'config'])
Z([[7],[3,'processBlockConfig']])
Z([3,'type'])
Z([3,'handleNextStep'])
Z([[6],[[7],[3,'config']],[3,'disabled']])
Z([[6],[[7],[3,'config']],[3,'done']])
Z([[6],[[7],[3,'config']],[3,'finished']])
Z([[6],[[7],[3,'config']],[3,'showArrow']])
Z([[6],[[7],[3,'config']],[3,'step']])
Z([[7],[3,'taskDefineNo']])
Z([[6],[[7],[3,'config']],[3,'title']])
Z([[6],[[7],[3,'config']],[3,'type']])
Z([3,'#ff720d'])
Z([3,'van-dialog'])
Z([3,'van-toast'])
Z([3,'text-align: center;'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_28);return __WXML_GLOBAL__.ops_cached.$gwx29_28
}
function gz$gwx29_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_29)return __WXML_GLOBAL__.ops_cached.$gwx29_29
__WXML_GLOBAL__.ops_cached.$gwx29_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clamp custom-class'])
Z([a,[3,'clamp__content '],[[7],[3,'contentClass']]])
Z([[7],[3,'content']])
Z([a,[3,'-webkit-line-clamp: '],[[7],[3,'maxLine']],[3,';max-height: '],[[2,'?:'],[[7],[3,'isClamped']],[[2,'+'],[[7],[3,'maxHeight']],[1,'px']],[1,'inherit']]])
Z([[7],[3,'needAction']])
Z([3,'clamp__fake-content'])
Z(z[2])
Z([3,'fake-content'])
Z([[7],[3,'showAction']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_29);return __WXML_GLOBAL__.ops_cached.$gwx29_29
}
function gz$gwx29_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_30)return __WXML_GLOBAL__.ops_cached.$gwx29_30
__WXML_GLOBAL__.ops_cached.$gwx29_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_30);return __WXML_GLOBAL__.ops_cached.$gwx29_30
}
function gz$gwx29_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_31)return __WXML_GLOBAL__.ops_cached.$gwx29_31
__WXML_GLOBAL__.ops_cached.$gwx29_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-item custom-class'])
Z([[7],[3,'showLogo']])
Z([a,[3,'feed-item__content '],[[2,'?:'],[[2,'!'],[[7],[3,'showLogo']]],[1,'feed-item__content--no-img'],[1,'']]])
Z([[7],[3,'text']])
Z([3,'feed-item__text'])
Z([3,'全文'])
Z([[6],[[6],[[7],[3,'video']],[3,'video']],[3,'video_id']])
Z([3,'handleGetSrc'])
Z([[7],[3,'video']])
Z([[7],[3,'videoKdtId']])
Z([[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]])
Z([3,'_handleImageLoad'])
Z([3,'_handlePreview'])
Z([[7],[3,'imageList']])
Z([3,'after-media'])
Z([[2,'!'],[[2,'!'],[[7],[3,'linkMaterial']]]])
Z([[7],[3,'itemId']])
Z([[7],[3,'linkMaterial']])
Z([[2,'||'],[[7],[3,'materialId']],[[6],[[7],[3,'linkMaterial']],[3,'linkId']]])
Z([[7],[3,'materialType']])
Z([[2,'!'],[[2,'!'],[[7],[3,'item']]]])
Z([3,'feed-item__linked-goods'])
Z([[6],[[7],[3,'item']],[3,'goodsInfo']])
Z([[6],[[7],[3,'item']],[3,'imgMaskText']])
Z([[7],[3,'loggerType']])
Z([[7],[3,'materialId']])
Z([[6],[[7],[3,'item']],[3,'showImgMask']])
Z([3,'goods-title-class'])
Z([1,true])
Z([3,'before-bottom'])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_31);return __WXML_GLOBAL__.ops_cached.$gwx29_31
}
function gz$gwx29_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_32)return __WXML_GLOBAL__.ops_cached.$gwx29_32
__WXML_GLOBAL__.ops_cached.$gwx29_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'useNavigator']])
Z([1,true])
Z([3,'handleItemClick'])
Z([3,'linked-goods custom-class'])
Z([[7],[3,'showImgMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_32);return __WXML_GLOBAL__.ops_cached.$gwx29_32
}
function gz$gwx29_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_33)return __WXML_GLOBAL__.ops_cached.$gwx29_33
__WXML_GLOBAL__.ops_cached.$gwx29_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_33);return __WXML_GLOBAL__.ops_cached.$gwx29_33
}
function gz$gwx29_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_34)return __WXML_GLOBAL__.ops_cached.$gwx29_34
__WXML_GLOBAL__.ops_cached.$gwx29_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'material-list'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'materialList']],[3,'length']]]])
Z([1,true])
Z([3,'material-list-content'])
Z([3,'material'])
Z([[7],[3,'materialList']])
Z([3,'index'])
Z([3,'handleGetSrc'])
Z([3,'handleTriggerHide'])
Z([3,'feed-item'])
Z([3,'goods-title'])
Z([[6],[[7],[3,'material']],[3,'formatImageList']])
Z([[6],[[7],[3,'material']],[3,'item']])
Z([3,'item-class'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'material']],[3,'linkMaterial']])
Z([3,'salesMtrl'])
Z([[6],[[7],[3,'material']],[3,'id']])
Z([[6],[[7],[3,'material']],[3,'materialType']])
Z([[6],[[7],[3,'material']],[3,'formatText']])
Z([[6],[[7],[3,'material']],[3,'formatTitle']])
Z([[6],[[7],[3,'material']],[3,'videoData']])
Z([3,'action-area van-hairline--bottom'])
Z([3,'bottom'])
Z([3,'handleSave'])
Z([1,false])
Z([3,'#ff720d'])
Z([3,'share-btn'])
Z(z[14])
Z([[7],[3,'material']])
Z(z[2])
Z([3,'small'])
Z([[2,'&&'],[[7],[3,'loading']],[[2,'!'],[[7],[3,'finished']]]])
Z([3,'spinner'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_34);return __WXML_GLOBAL__.ops_cached.$gwx29_34
}
function gz$gwx29_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_35)return __WXML_GLOBAL__.ops_cached.$gwx29_35
__WXML_GLOBAL__.ops_cached.$gwx29_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[2,'!'],[[7],[3,'loadingBaseInfo']]])
Z([3,'material'])
Z([[2,'!'],[[7],[3,'canOperate']]])
Z([1,true])
Z([3,'#f7f8fa'])
Z([3,'handleChange'])
Z([3,'material-search--input'])
Z([3,'请输入商品名称，素材标题等关键字'])
Z([3,'color: #c8c9cc'])
Z([[7],[3,'keyword']])
Z([[7],[3,'active']])
Z([3,'handleTabChange'])
Z([3,'#FF4444'])
Z([3,'material-tabs'])
Z([3,'20'])
Z(z[4])
Z([3,'5'])
Z([3,'100'])
Z([[7],[3,'materialTabs']])
Z([3,'title'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'handleGetSrc'])
Z([3,'handleSave'])
Z([3,'handleTriggerHide'])
Z([[7],[3,'finished']])
Z([[7],[3,'loadingMaterialList']])
Z([[7],[3,'materialList']])
Z([3,'handleClose'])
Z([3,'bottom'])
Z([[7],[3,'showSaveTip']])
Z([3,'van-dialog'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_35);return __WXML_GLOBAL__.ops_cached.$gwx29_35
}
__WXML_GLOBAL__.ops_set.$gwx29=z;
__WXML_GLOBAL__.ops_init.$gwx29=true;
var nv_require=function(){var nnm={"p_./packages/guide/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/guide/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/guide/@vant/weapp/dist/field/index.wxs":np_2,"p_./packages/guide/@vant/weapp/dist/image/index.wxs":np_3,"p_./packages/guide/@vant/weapp/dist/sticky/index.wxs":np_4,"p_./packages/guide/@vant/weapp/dist/tag/index.wxs":np_5,"p_./packages/guide/@vant/weapp/dist/uploader/index.wxs":np_6,"p_./packages/guide/zone/helpers/wx.wxs":np_7,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/guide/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/button/index.wxs");
f_['./packages/guide/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/cell/index.wxs");
f_['./packages/guide/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/field/index.wxs");
f_['./packages/guide/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/field/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/image/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/image/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/image/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/image/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/image/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/image/index.wxs");
f_['./packages/guide/@vant/weapp/dist/image/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/image/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/image/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){return(nv_style([({nv_width:nv_addUnit(nv_data.nv_width),nv_height:nv_addUnit(nv_data.nv_height),'nv_border-radius':nv_addUnit(nv_data.nv_radius),}),nv_data.nv_radius ? 'overflow: hidden':null]))};var nv_FIT_MODE_MAP = ({nv_none:'center',nv_fill:'scaleToFill',nv_cover:'aspectFill',nv_contain:'aspectFit',nv_widthFix:'widthFix',nv_heightFix:'heightFix',});function nv_mode(nv_fit){return(nv_FIT_MODE_MAP[((nt_0=(nv_fit),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_mode:nv_mode,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/search/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/search/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/search/index.wxml']['utils']();

f_['./packages/guide/@vant/weapp/dist/sticky/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/sticky/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/sticky/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/sticky/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/sticky/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/sticky/index.wxs");
f_['./packages/guide/@vant/weapp/dist/sticky/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/sticky/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/sticky/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/tag/index.wxs");
f_['./packages/guide/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/tag/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/guide/@vant/weapp/dist/uploader/index.wxml']={};
f_['./packages/guide/@vant/weapp/dist/uploader/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/guide/@vant/weapp/dist/uploader/index.wxml']['utils']();
f_['./packages/guide/@vant/weapp/dist/uploader/index.wxml']['computed'] =f_['./packages/guide/@vant/weapp/dist/uploader/index.wxs'] || nv_require("p_./packages/guide/@vant/weapp/dist/uploader/index.wxs");
f_['./packages/guide/@vant/weapp/dist/uploader/index.wxml']['computed']();

f_['./packages/guide/@vant/weapp/dist/uploader/index.wxs'] = nv_require("p_./packages/guide/@vant/weapp/dist/uploader/index.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_sizeStyle(nv_data){return("Array" === nv_data.nv_previewSize.nv_constructor ? nv_style(({nv_width:nv_addUnit(nv_data.nv_previewSize[(0)]),nv_height:nv_addUnit(nv_data.nv_previewSize[(1)]),})):nv_style(({nv_width:nv_addUnit(nv_data.nv_previewSize),nv_height:nv_addUnit(nv_data.nv_previewSize),})))};nv_module.nv_exports = ({nv_sizeStyle:nv_sizeStyle,});return nv_module.nv_exports;}

f_['./packages/guide/zone/components/linked-goods/index.wxml']={};
f_['./packages/guide/zone/components/linked-goods/index.wxml']['utils'] =f_['./packages/guide/zone/helpers/wx.wxs'] || nv_require("p_./packages/guide/zone/helpers/wx.wxs");
f_['./packages/guide/zone/components/linked-goods/index.wxml']['utils']();

f_['./packages/guide/zone/helpers/wx.wxs'] = nv_require("p_./packages/guide/zone/helpers/wx.wxs");
function np_7(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_handleNumberFormat(nv_val){if (nv_val <= 9999){return(nv_val)};var nv_newVal = nv_val / 10000;if (nv_newVal < 1.1){return('1万')};return(nv_newVal.nv_toFixed(1) + "\x5cu4E07")};nv_module.nv_exports = ({nv_cent2yuan:nv_cent2yuan,nv_handleNumberFormat:nv_handleNumberFormat,});return nv_module.nv_exports;}

f_['./packages/guide/zone/material/components/list/index.wxml']={};
f_['./packages/guide/zone/material/components/list/index.wxml']['utils'] =f_['./packages/guide/zone/helpers/wx.wxs'] || nv_require("p_./packages/guide/zone/helpers/wx.wxs");
f_['./packages/guide/zone/material/components/list/index.wxml']['utils']();

var x=['./packages/guide/@vant/weapp/dist/button/index.wxml','./packages/guide/@vant/weapp/dist/cell/index.wxml','./packages/guide/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/guide/@vant/weapp/dist/field/input.wxml','./packages/guide/@vant/weapp/dist/field/textarea.wxml','./packages/guide/@vant/weapp/dist/image/index.wxml','./packages/guide/@vant/weapp/dist/search/index.wxml','./packages/guide/@vant/weapp/dist/sticky/index.wxml','./packages/guide/@vant/weapp/dist/tag/index.wxml','./packages/guide/@vant/weapp/dist/uploader/index.wxml','./packages/guide/@y/captain-weapp/dist/packages/rich-text/index.wxml','./packages/guide/components/showcase/video/index.wxml','./packages/guide/promote/goods/components/base-info/index.wxml','./packages/guide/promote/goods/components/commission-info/index.wxml','./packages/guide/promote/goods/components/good-item/index.wxml','./packages/guide/promote/goods/components/good-list/index.wxml','./packages/guide/promote/goods/components/ump-tab/index.wxml','./packages/guide/promote/goods/index.wxml','./packages/guide/task/moments/components/data-overview-card/index.wxml','./packages/guide/task/moments/components/material/index.wxml','./packages/guide/task/moments/components/top-card/index.wxml','./packages/guide/task/moments/index.wxml','./packages/guide/task/process/components/confirm-upload/index.wxml','./packages/guide/task/process/components/moments-image-list/index.wxml','./packages/guide/task/process/components/process-block/index.wxml','./packages/guide/task/process/components/send-moments-task/index.wxml','./packages/guide/task/process/components/text-link-copy/index.wxml','./packages/guide/task/process/index.wxml','./packages/guide/zone/components/clamp/index.wxml','./packages/guide/zone/components/feed-item/components/gallery/index.wxml','./packages/guide/zone/components/feed-item/index.wxml','./packages/guide/zone/components/linked-goods/index.wxml','./packages/guide/zone/components/linked-url/index.wxml','./packages/guide/zone/material/components/list/index.wxml','./packages/guide/zone/material/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_1()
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
var z=gz$gwx29_2()
var oJ=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
var tM=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(lK,tM)
}
else{lK.wxVkey=2
var eN=_n('slot')
_rz(z,eN,'name',10,e,s,gg)
_(lK,eN)
}
var bO=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,13,e,s,gg)){oP.wxVkey=1
}
else{oP.wxVkey=2
var oR=_n('slot')
_rz(z,oR,'name',15,e,s,gg)
_(oP,oR)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',17,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var hU=_n('slot')
_rz(z,hU,'name',19,e,s,gg)
_(cT,hU)
}
else if(_oz(z,20,e,s,gg)){cT.wxVkey=2
}
cT.wxXCkey=1
_(xQ,fS)
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(oJ,bO)
var oV=_n('view')
_rz(z,oV,'class',21,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,22,e,s,gg)){cW.wxVkey=1
}
else{cW.wxVkey=2
var oX=_n('slot')
_(cW,oX)
}
cW.wxXCkey=1
_(oJ,oV)
var aL=_v()
_(oJ,aL)
if(_oz(z,24,e,s,gg)){aL.wxVkey=1
var lY=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(aL,lY)
}
else{aL.wxVkey=2
var aZ=_n('slot')
_rz(z,aZ,'name',29,e,s,gg)
_(aL,aZ)
}
var t1=_n('slot')
_rz(z,t1,'name',30,e,s,gg)
_(oJ,t1)
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
_(r,oJ)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx29_3()
var b3=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var f7=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(b3,f7)
var o4=_v()
_(b3,o4)
if(_oz(z,14,e,s,gg)){o4.wxVkey=1
}
else{o4.wxVkey=2
var c8=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(o4,c8)
}
var h9=_n('view')
_rz(z,h9,'class',18,e,s,gg)
var oBB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var lCB=_n('slot')
_rz(z,lCB,'name',21,e,s,gg)
_(oBB,lCB)
_(h9,oBB)
var o0=_v()
_(h9,o0)
if(_oz(z,22,e,s,gg)){o0.wxVkey=1
var aDB=e_[x[2]].j
_ic(x[3],e_,x[2],e,s,o0,gg);
aDB.pop()
}
else{o0.wxVkey=2
var tEB=e_[x[2]].j
_ic(x[4],e_,x[2],e,s,o0,gg);
tEB.pop()
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,24,e,s,gg)){cAB.wxVkey=1
var eFB=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(cAB,eFB)
}
var bGB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,30,e,s,gg)){oHB.wxVkey=1
var xIB=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(oHB,xIB)
}
var oJB=_n('slot')
_rz(z,oJB,'name',34,e,s,gg)
_(bGB,oJB)
var fKB=_n('slot')
_rz(z,fKB,'name',35,e,s,gg)
_(bGB,fKB)
oHB.wxXCkey=1
oHB.wxXCkey=3
_(h9,bGB)
var cLB=_n('slot')
_rz(z,cLB,'name',36,e,s,gg)
_(h9,cLB)
o0.wxXCkey=1
cAB.wxXCkey=1
cAB.wxXCkey=3
_(b3,h9)
var x5=_v()
_(b3,x5)
if(_oz(z,37,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,38,e,s,gg)){o6.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
_(r,b3)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx29_4()
return r
}
e_[x[5]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx29_5()
return r
}
e_[x[6]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx29_6()
var oPB=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,3,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,4,e,s,gg)){aRB.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',5,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,6,e,s,gg)){bUB.wxVkey=1
var oVB=_n('slot')
_rz(z,oVB,'name',7,e,s,gg)
_(bUB,oVB)
}
else{bUB.wxVkey=2
var xWB=_mz(z,'a',['customClass',9,'name',1],[],e,s,gg)
_(bUB,xWB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
_(aRB,eTB)
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'class',12,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,13,e,s,gg)){fYB.wxVkey=1
var cZB=_n('slot')
_rz(z,cZB,'name',14,e,s,gg)
_(fYB,cZB)
}
else{fYB.wxVkey=2
var h1B=_mz(z,'a',['customClass',16,'name',1],[],e,s,gg)
_(fYB,h1B)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
_(tSB,oXB)
}
lQB.wxXCkey=1
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
_(r,oPB)
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx29_7()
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
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx29_8()
var cGC=_n('slot')
_(r,cGC)
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx29_9()
var lIC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tKC=_n('slot')
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,2,e,s,gg)){aJC.wxVkey=1
var eLC=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(aJC,eLC)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
_(r,lIC)
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx29_10()
var oNC=_n('view')
_rz(z,oNC,'class',0,e,s,gg)
var oPC=_v()
_(oNC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,3,hSC,cRC,gg)){oVC.wxVkey=1
var lWC=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],hSC,cRC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,7,hSC,cRC,gg)){aXC.wxVkey=1
}
else if(_oz(z,8,hSC,cRC,gg)){aXC.wxVkey=2
}
else{aXC.wxVkey=3
var b1C=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'style',3],[],hSC,cRC,gg)
var o2C=_mz(z,'a',['class',14,'name',1],[],hSC,cRC,gg)
_(b1C,o2C)
_(aXC,b1C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,16,hSC,cRC,gg)){tYC.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',17,hSC,cRC,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,18,hSC,cRC,gg)){o4C.wxVkey=1
var c6C=_mz(z,'a',['class',19,'name',1],[],hSC,cRC,gg)
_(o4C,c6C)
}
else{o4C.wxVkey=2
var h7C=_n('b')
_rz(z,h7C,'customClass',22,hSC,cRC,gg)
_(o4C,h7C)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,23,hSC,cRC,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
o4C.wxXCkey=3
o4C.wxXCkey=3
f5C.wxXCkey=1
_(tYC,x3C)
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,24,hSC,cRC,gg)){eZC.wxVkey=1
var o8C=_mz(z,'view',['catch:tap',25,'class',1,'data-index',2],[],hSC,cRC,gg)
var c9C=_mz(z,'a',['class',28,'name',1],[],hSC,cRC,gg)
_(o8C,c9C)
_(eZC,o8C)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
_(oVC,lWC)
}
oVC.wxXCkey=1
oVC.wxXCkey=3
return oTC
}
oPC.wxXCkey=4
_2z(z,1,fQC,e,s,gg,oPC,'item','index','index')
var xOC=_v()
_(oNC,xOC)
if(_oz(z,30,e,s,gg)){xOC.wxVkey=1
var lAD=_mz(z,'view',['bindtap',31,'class',1],[],e,s,gg)
var aBD=_n('slot')
_(lAD,aBD)
_(xOC,lAD)
var o0C=_v()
_(xOC,o0C)
if(_oz(z,33,e,s,gg)){o0C.wxVkey=1
var tCD=_mz(z,'view',['bindtap',34,'class',1,'style',2],[],e,s,gg)
var bED=_mz(z,'a',['class',37,'name',1],[],e,s,gg)
_(tCD,bED)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,39,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
_(o0C,tCD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
}
xOC.wxXCkey=1
xOC.wxXCkey=3
_(r,oNC)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx29_11()
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx29_12()
var oHD=_mz(z,'a',['bindended',0,'bindpause',1,'bindplay',1,'bindtimeupdate',2,'class',3,'poster',4,'src',5],[],e,s,gg)
_(r,oHD)
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx29_13()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var oLD=_mz(z,'navigator',['class',1,'url',1],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
}
var oND=_n('view')
_rz(z,oND,'class',4,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,5,e,s,gg)){lOD.wxVkey=1
var tQD=_mz(z,'b',['class',6,'color',1,'textColor',2],[],e,s,gg)
_(lOD,tQD)
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,9,e,s,gg)){aPD.wxVkey=1
}
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
_(oLD,oND)
cMD.wxXCkey=1
_(cJD,oLD)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,10,e,s,gg)){hKD.wxVkey=1
var eRD=_mz(z,'a',['bind:set-share',11,'customIcon',1,'getShareOpportunity',2,'goodsInfo',3,'needBindRelation',4,'needUpdatePath',5,'scenes',6,'special',7,'useExternalProfit',8],[],e,s,gg)
var bSD=_mz(z,'c',['bind:click',20,'class',1,'color',2,'icon',3,'round',4,'size',5,'slot',6],[],e,s,gg)
_(eRD,bSD)
_(hKD,eRD)
}
hKD.wxXCkey=1
hKD.wxXCkey=3
_(r,cJD)
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx29_14()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_n('view')
_rz(z,oVD,'class',1,e,s,gg)
var cXD=_mz(z,'a',['bind:set-share',2,'class',1,'customIcon',2,'getShareOpportunity',3,'goodsInfo',4,'needBindRelation',5,'needUpdatePath',6,'scenes',7,'special',8,'useExternalProfit',9],[],e,s,gg)
var hYD=_mz(z,'b',['bind:click',12,'class',1,'color',2,'icon',3,'round',4,'size',5,'slot',6],[],e,s,gg)
_(cXD,hYD)
_(oVD,cXD)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,19,e,s,gg)){fWD.wxVkey=1
}
fWD.wxXCkey=1
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx29_15()
var c1D=_n('view')
_rz(z,c1D,'class',0,e,s,gg)
var o2D=_mz(z,'a',['bind:handlePromoteBtnClickLog',1,'bind:updateShareInfo',1,'goodDetail',2,'goodsInfoForCube',3],[],e,s,gg)
_(c1D,o2D)
var l3D=_mz(z,'b',['bind:handlePromoteBtnClickLog',5,'bind:updateShareInfo',1,'goodDetail',2,'goodsInfoForCube',3],[],e,s,gg)
_(c1D,l3D)
_(r,c1D)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx29_16()
var t5D=_n('view')
_rz(z,t5D,'class',0,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var o0D=_n('view')
var cBE=_v()
_(o0D,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_mz(z,'b',['bind:handlePromoteBtnClickLog',5,'bind:updateShareInfo',1,'data-index',2,'goodDetail',3],[],cEE,oDE,gg)
_(oFE,aHE)
return oFE
}
cBE.wxXCkey=4
_2z(z,3,hCE,e,s,gg,cBE,'goodDetail','index','index')
var fAE=_v()
_(o0D,fAE)
if(_oz(z,9,e,s,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
_(e6D,o0D)
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,10,e,s,gg)){b7D.wxVkey=1
var tIE=_n('c')
_rz(z,tIE,'type',11,e,s,gg)
_(b7D,tIE)
}
var o8D=_v()
_(t5D,o8D)
if(_oz(z,12,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(t5D,x9D)
if(_oz(z,13,e,s,gg)){x9D.wxVkey=1
var eJE=_mz(z,'a',['description',14,'image',1],[],e,s,gg)
_(x9D,eJE)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
b7D.wxXCkey=3
o8D.wxXCkey=1
x9D.wxXCkey=1
x9D.wxXCkey=3
_(r,t5D)
return r
}
e_[x[17]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx29_17()
var oLE=_mz(z,'a',['active',0,'bind:click',1,'color',1,'lineHeight',2,'offsetTop',3,'sticky',4,'swipeThreshold',5,'tabClass',6,'zIndex',7],[],e,s,gg)
var xME=_v()
_(oLE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_mz(z,'b',['title',12,'titleStyle',1],[],cPE,fOE,gg)
_(hQE,cSE)
return hQE
}
xME.wxXCkey=4
_2z(z,10,oNE,e,s,gg,xME,'item','index','title')
_(r,oLE)
return r
}
e_[x[18]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx29_18()
var lUE=_mz(z,'f',['copyrightBgColor',0,'pageContainerClass',1,'pageBgColor',1],[],e,s,gg)
var aVE=_n('view')
_rz(z,aVE,'class',3,e,s,gg)
var eXE=_n('a')
var bYE=_mz(z,'g',['background',4,'bind:change',1,'customClass',2,'placeholder',3,'shape',4,'showAction',5,'useRightIconSlot',6,'value',7],[],e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,12,e,s,gg)){oZE.wxVkey=1
var x1E=_mz(z,'view',['bind:tap',13,'class',1,'slot',2],[],e,s,gg)
var o2E=_n('b')
_rz(z,o2E,'name',16,e,s,gg)
_(x1E,o2E)
_(oZE,x1E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
_(eXE,bYE)
_(aVE,eXE)
var f3E=_mz(z,'h',['active',17,'bind:click',1,'border',2,'customClass',3,'lineHeight',4,'offsetTop',5,'sticky',6,'swipeThreshold',7,'tabActiveClass',8,'tabClass',9,'zIndex',10],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'i',['title',31,'titleStyle',1],[],c7E,o6E,gg)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,29,h5E,e,s,gg,c4E,'item','index','title')
_(aVE,f3E)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,33,e,s,gg)){tWE.wxVkey=1
var tAF=_mz(z,'d',['active',34,'bind:handleActivityTypeChange',1,'class',2],[],e,s,gg)
_(tWE,tAF)
}
var eBF=_mz(z,'e',['bind:handlePromoteBtnClickLog',37,'bind:reFetchList',1,'bind:updateShareInfo',2,'failed',3,'finished',4,'goodsList',5,'loading',6],[],e,s,gg)
_(aVE,eBF)
var bCF=_n('c')
_rz(z,bCF,'id',44,e,s,gg)
_(aVE,bCF)
tWE.wxXCkey=1
tWE.wxXCkey=3
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[19]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx29_19()
var xEF=_v()
_(r,xEF)
var oFF=function(cHF,fGF,hIF,gg){
var cKF=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2,'style',3],[],cHF,fGF,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,6,cHF,fGF,gg)){oLF.wxVkey=1
var lMF=_mz(z,'a',['class',7,'name',1],[],cHF,fGF,gg)
_(oLF,lMF)
}
oLF.wxXCkey=1
oLF.wxXCkey=3
_(hIF,cKF)
return hIF
}
xEF.wxXCkey=4
_2z(z,0,oFF,e,s,gg,xEF,'item','index','*this')
return r
}
e_[x[20]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx29_20()
var tOF=_n('view')
_rz(z,tOF,'class',0,e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,1,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,2,e,s,gg)){bQF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
_(r,tOF)
return r
}
e_[x[21]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx29_21()
var xSF=_n('view')
_rz(z,xSF,'class',0,e,s,gg)
var fUF=_n('view')
_rz(z,fUF,'class',1,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,2,e,s,gg)){cVF.wxVkey=1
}
var hWF=_mz(z,'a',['kdtId',3,'showList',1,'showMaxNum',2,'taskDefineNo',3,'taskNo',4],[],e,s,gg)
_(fUF,hWF)
cVF.wxXCkey=1
_(xSF,fUF)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,8,e,s,gg)){oTF.wxVkey=1
var oXF=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,11,e,s,gg)){cYF.wxVkey=1
var oZF=_n('b')
_rz(z,oZF,'name',12,e,s,gg)
_(cYF,oZF)
}
else{cYF.wxVkey=2
var l1F=_n('b')
_rz(z,l1F,'name',14,e,s,gg)
_(cYF,l1F)
}
cYF.wxXCkey=1
cYF.wxXCkey=3
cYF.wxXCkey=3
_(oTF,oXF)
}
oTF.wxXCkey=1
oTF.wxXCkey=3
_(r,xSF)
return r
}
e_[x[22]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx29_22()
var t3F=_n('j')
_rz(z,t3F,'pageContainerClass',0,e,s,gg)
var e4F=_mz(z,'b',['kdtId',1,'overviewData',1,'taskDefineNo',2,'taskDetail',3,'taskNo',4],[],e,s,gg)
_(t3F,e4F)
var b5F=_n('view')
_rz(z,b5F,'class',6,e,s,gg)
var o6F=_n('c')
_rz(z,o6F,'material',7,e,s,gg)
_(b5F,o6F)
var x7F=_n('view')
_rz(z,x7F,'class',8,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,9,e,s,gg)){o8F.wxVkey=1
var hAG=_mz(z,'d',['bind:click',10,'block',1,'class',2,'color',3,'disabled',4,'plain',5,'round',6,'size',7],[],e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,18,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(o8F,hAG)
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,19,e,s,gg)){f9F.wxVkey=1
var cCG=_mz(z,'d',['bind:click',20,'block',1,'class',2,'color',3,'disabled',4,'plain',5,'round',6,'size',7],[],e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,28,e,s,gg)){oDG.wxVkey=1
}
oDG.wxXCkey=1
_(f9F,cCG)
}
var c0F=_v()
_(x7F,c0F)
if(_oz(z,29,e,s,gg)){c0F.wxVkey=1
var lEG=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var aFG=_n('i')
_rz(z,aFG,'name',32,e,s,gg)
_(lEG,aFG)
_(c0F,lEG)
}
else if(_oz(z,33,e,s,gg)){c0F.wxVkey=2
var tGG=_mz(z,'f',['accept',34,'bind:after-read',1,'bind:oversize',2,'maxSize',3],[],e,s,gg)
var eHG=_n('a')
_(tGG,eHG)
var bIG=_n('i')
_rz(z,bIG,'name',38,e,s,gg)
_(tGG,bIG)
_(c0F,tGG)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
f9F.wxXCkey=1
f9F.wxXCkey=3
c0F.wxXCkey=1
c0F.wxXCkey=3
c0F.wxXCkey=3
_(b5F,x7F)
_(t3F,b5F)
var oJG=_mz(z,'e',['bind:close',39,'position',1,'show',2],[],e,s,gg)
_(t3F,oJG)
var xKG=_mz(z,'g',['bind:close',42,'bind:getuserinfo',1,'className',2,'confirmButtonColor',3,'confirmButtonText',4,'show',5,'useSlot',6],[],e,s,gg)
_(t3F,xKG)
var oLG=_n('g')
_rz(z,oLG,'id',49,e,s,gg)
_(t3F,oLG)
var fMG=_n('h')
_rz(z,fMG,'id',50,e,s,gg)
_(t3F,fMG)
_(r,t3F)
return r
}
e_[x[23]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx29_23()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,1,e,s,gg)){oPG.wxVkey=1
var oRG=_mz(z,'a',['accept',2,'bind:after-read',1,'bind:delete',2,'bind:oversize',3,'deletable',4,'disabled',5,'fileList',6,'imageFit',7,'maxCount',8,'maxSize',9],[],e,s,gg)
_(oPG,oRG)
}
else{oPG.wxVkey=2
}
var cQG=_v()
_(hOG,cQG)
if(_oz(z,13,e,s,gg)){cQG.wxVkey=1
var lSG=_n('view')
var aTG=_mz(z,'b',['class',14,'customStyle',1],[],e,s,gg)
_(lSG,aTG)
var tUG=_mz(z,'c',[':disabled',16,'bind:click',1,'block',2,'class',3,'color',4,'customStyle',5,'round',6,'size',7,'type',8],[],e,s,gg)
_(lSG,tUG)
_(cQG,lSG)
}
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
cQG.wxXCkey=3
_(r,hOG)
return r
}
e_[x[24]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx29_24()
var bWG=_n('view')
_rz(z,bWG,'class',0,e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,1,e,s,gg)){oXG.wxVkey=1
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,2,e,s,gg)){xYG.wxVkey=1
var oZG=_n('view')
var f1G=_mz(z,'a',['class',3,'customStyle',1],[],e,s,gg)
_(oZG,f1G)
var c2G=_mz(z,'b',[':disabled',5,'bind:click',1,'block',2,'class',3,'color',4,'customStyle',5,'plain',6,'size',7,'type',8],[],e,s,gg)
_(oZG,c2G)
_(xYG,oZG)
}
oXG.wxXCkey=1
xYG.wxXCkey=1
xYG.wxXCkey=3
_(r,bWG)
return r
}
e_[x[25]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx29_25()
var o4G=_n('view')
_rz(z,o4G,'class',0,e,s,gg)
var t9G=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,3,e,s,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,4,e,s,gg)){bAH.wxVkey=1
var oBH=_mz(z,'e',['color',5,'name',1,'size',2,'style',3],[],e,s,gg)
_(bAH,oBH)
}
e0G.wxXCkey=1
bAH.wxXCkey=1
bAH.wxXCkey=3
_(o4G,t9G)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,9,e,s,gg)){c5G.wxVkey=1
var xCH=_mz(z,'a',['bind:next',10,'disabled',1,'finished',2,'step',3,'taskDefineNo',4],[],e,s,gg)
_(c5G,xCH)
}
var o6G=_v()
_(o4G,o6G)
if(_oz(z,15,e,s,gg)){o6G.wxVkey=1
var oDH=_mz(z,'c',['bind:next',16,'bind:updateRenderFlag',1,'disabled',2,'done',3,'finished',4,'rendered',5,'step',6,'taskDefineNo',7],[],e,s,gg)
_(o6G,oDH)
}
var l7G=_v()
_(o4G,l7G)
if(_oz(z,24,e,s,gg)){l7G.wxVkey=1
var fEH=_mz(z,'b',['bind:next',25,'disabled',1,'done',2,'finished',3,'step',4,'taskDefineNo',5],[],e,s,gg)
_(l7G,fEH)
}
var a8G=_v()
_(o4G,a8G)
if(_oz(z,31,e,s,gg)){a8G.wxVkey=1
var cFH=_mz(z,'d',['bind:next',32,'disabled',1,'done',2,'finished',3,'step',4],[],e,s,gg)
_(a8G,cFH)
}
c5G.wxXCkey=1
c5G.wxXCkey=3
o6G.wxXCkey=1
o6G.wxXCkey=3
l7G.wxXCkey=1
l7G.wxXCkey=3
a8G.wxXCkey=1
a8G.wxXCkey=3
_(r,o4G)
return r
}
e_[x[26]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx29_26()
var oHH=_v()
_(r,oHH)
if(_oz(z,0,e,s,gg)){oHH.wxVkey=1
var cIH=_n('view')
_rz(z,cIH,'class',1,e,s,gg)
var oJH=_mz(z,'a',['class',2,'customStyle',1],[],e,s,gg)
_(cIH,oJH)
var lKH=_mz(z,'b',[':disabled',4,'bind:click',1,'block',2,'class',3,'color',4,'customStyle',5,'plain',6,'size',7,'type',8],[],e,s,gg)
_(cIH,lKH)
_(oHH,cIH)
}
oHH.wxXCkey=1
oHH.wxXCkey=3
return r
}
e_[x[27]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx29_27()
var tMH=_n('view')
_rz(z,tMH,'class',0,e,s,gg)
var eNH=_n('a')
_rz(z,eNH,'material',1,e,s,gg)
_(tMH,eNH)
var bOH=_mz(z,'b',['bind:click',2,'bind:disabled',1,'block',2,'class',3,'color',4,'customStyle',5,'plain',6,'size',7,'type',8],[],e,s,gg)
_(tMH,bOH)
_(r,tMH)
return r
}
e_[x[28]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx29_28()
var xQH=_n('d')
_rz(z,xQH,'pageContainerClass',0,e,s,gg)
var oRH=_v()
_(xQH,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_mz(z,'a',['bind:nextstep',4,'disabled',1,'done',2,'finished',3,'showArrow',4,'step',5,'taskDefineNo',6,'title',7,'type',8],[],hUH,cTH,gg)
_(oVH,oXH)
return oVH
}
oRH.wxXCkey=4
_2z(z,2,fSH,e,s,gg,oRH,'config','index','type')
var lYH=_mz(z,'b',['confirmButtonColor',13,'id',1],[],e,s,gg)
_(xQH,lYH)
var aZH=_mz(z,'c',['id',15,'style',1],[],e,s,gg)
_(xQH,aZH)
_(r,xQH)
return r
}
e_[x[29]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx29_29()
var e2H=_n('view')
_rz(z,e2H,'class',0,e,s,gg)
var o4H=_mz(z,'a',['class',1,'html',1,'style',2],[],e,s,gg)
_(e2H,o4H)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,4,e,s,gg)){b3H.wxVkey=1
var o6H=_mz(z,'a',['class',5,'html',1,'id',2],[],e,s,gg)
_(b3H,o6H)
var x5H=_v()
_(b3H,x5H)
if(_oz(z,8,e,s,gg)){x5H.wxVkey=1
}
x5H.wxXCkey=1
}
b3H.wxXCkey=1
b3H.wxXCkey=3
_(r,e2H)
return r
}
e_[x[30]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx29_30()
return r
}
e_[x[31]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx29_31()
var h9H=_n('view')
_rz(z,h9H,'class',0,e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,1,e,s,gg)){o0H.wxVkey=1
}
var cAI=_n('view')
_rz(z,cAI,'class',2,e,s,gg)
var eFI=_mz(z,'c',['content',3,'customClass',1,'expandText',2],[],e,s,gg)
_(cAI,eFI)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,6,e,s,gg)){oBI.wxVkey=1
var bGI=_mz(z,'a',['bind:get-src',7,'componentData',1,'kdtId',2],[],e,s,gg)
_(oBI,bGI)
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,10,e,s,gg)){lCI.wxVkey=1
var oHI=_mz(z,'b',['bind:load',11,'bind:preview',1,'imgList',2],[],e,s,gg)
_(lCI,oHI)
}
var xII=_n('slot')
_rz(z,xII,'name',14,e,s,gg)
_(cAI,xII)
var aDI=_v()
_(cAI,aDI)
if(_oz(z,15,e,s,gg)){aDI.wxVkey=1
var oJI=_mz(z,'e',['contentId',16,'linkMaterial',1,'materialId',2,'materialType',3],[],e,s,gg)
_(aDI,oJI)
}
var tEI=_v()
_(cAI,tEI)
if(_oz(z,20,e,s,gg)){tEI.wxVkey=1
var fKI=_mz(z,'d',['customClass',21,'goodsInfo',1,'imgMaskText',2,'loggerType',3,'materialId',4,'showImgMask',5,'titleClass',6,'useNavigator',7],[],e,s,gg)
_(tEI,fKI)
}
var cLI=_n('slot')
_rz(z,cLI,'name',29,e,s,gg)
_(cAI,cLI)
var hMI=_n('slot')
_rz(z,hMI,'name',30,e,s,gg)
_(cAI,hMI)
oBI.wxXCkey=1
oBI.wxXCkey=3
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
_(h9H,cAI)
o0H.wxXCkey=1
_(r,h9H)
return r
}
e_[x[32]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx29_32()
var cOI=_n('view')
var oPI=_v()
_(cOI,oPI)
if(_oz(z,0,e,s,gg)){oPI.wxVkey=1
}
else{oPI.wxVkey=2
var lQI=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,4,e,s,gg)){aRI.wxVkey=1
}
var tSI=_n('slot')
_(lQI,tSI)
aRI.wxXCkey=1
_(oPI,lQI)
}
oPI.wxXCkey=1
_(r,cOI)
return r
}
e_[x[33]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx29_33()
return r
}
e_[x[34]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx29_34()
var oVI=_n('view')
_rz(z,oVI,'class',0,e,s,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,1,e,s,gg)){xWI.wxVkey=1
}
else{xWI.wxVkey=2
var oXI=_n('view')
_rz(z,oXI,'class',3,e,s,gg)
var cZI=_v()
_(oXI,cZI)
var h1I=function(c3I,o2I,o4I,gg){
var a6I=_mz(z,'a',['bind:get-src',7,'bind:preview',1,'customClass',2,'goodsTitleClass',3,'imageList',4,'item',5,'itemCustomClass',6,'itemIndex',7,'linkMaterial',8,'loggerType',9,'materialId',10,'materialType',11,'text',12,'title',13,'video',14],[],c3I,o2I,gg)
var t7I=_mz(z,'view',['class',22,'slot',1],[],c3I,o2I,gg)
var e8I=_mz(z,'b',['bind:click',24,'border',1,'color',2,'customClass',3,'data-index',4,'data-material',5,'round',6,'size',7],[],c3I,o2I,gg)
_(t7I,e8I)
_(a6I,t7I)
_(o4I,a6I)
return o4I
}
cZI.wxXCkey=4
_2z(z,5,h1I,e,s,gg,cZI,'material','index','index')
var fYI=_v()
_(oXI,fYI)
if(_oz(z,32,e,s,gg)){fYI.wxVkey=1
var b9I=_n('c')
_rz(z,b9I,'type',33,e,s,gg)
_(fYI,b9I)
}
fYI.wxXCkey=1
fYI.wxXCkey=3
_(xWI,oXI)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
_(r,oVI)
return r
}
e_[x[35]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx29_35()
var xAJ=_n('b')
_rz(z,xAJ,'pageContainerClass',0,e,s,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,1,e,s,gg)){oBJ.wxVkey=1
var fCJ=_n('view')
_rz(z,fCJ,'class',2,e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,3,e,s,gg)){cDJ.wxVkey=1
}
else{cDJ.wxVkey=2
var hEJ=_n('view')
var oFJ=_mz(z,'c',['background',5,'bind:change',1,'customClass',2,'placeholder',3,'placeholderStyle',4,'value',5],[],e,s,gg)
_(hEJ,oFJ)
var cGJ=_mz(z,'d',['active',11,'bind:change',1,'color',2,'customClass',3,'lineWidth',4,'sticky',5,'swipeThreshold',6,'zIndex',7],[],e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
var lIJ=function(tKJ,aJJ,eLJ,gg){
var oNJ=_n('e')
_rz(z,oNJ,'title',21,tKJ,aJJ,gg)
_(eLJ,oNJ)
return eLJ
}
oHJ.wxXCkey=4
_2z(z,19,lIJ,e,s,gg,oHJ,'item','index','title')
var xOJ=_mz(z,'a',['bind:get-src',22,'bind:handle-save',1,'bind:preview',2,'finished',3,'loading',4,'materialList',5],[],e,s,gg)
_(cGJ,xOJ)
_(hEJ,cGJ)
_(cDJ,hEJ)
}
cDJ.wxXCkey=1
cDJ.wxXCkey=3
_(oBJ,fCJ)
}
var oPJ=_mz(z,'f',['bind:close',28,'position',1,'show',2],[],e,s,gg)
_(xAJ,oPJ)
var fQJ=_n('g')
_rz(z,fQJ,'id',31,e,s,gg)
_(xAJ,fQJ)
var cRJ=_n('h')
_rz(z,cRJ,'id',32,e,s,gg)
_(xAJ,cRJ)
oBJ.wxXCkey=1
oBJ.wxXCkey=3
_(r,xAJ)
return r
}
e_[x[36]]={f:m34,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/guide/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/button/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/button/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/cell/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/cell/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/field/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/field/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/image/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/image/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/image/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/image/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/image/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/search/index.json'] = {"component":true,"usingComponents":{"a":"../field/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/search/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/search/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/search/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/search/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/sticky/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/sticky/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/sticky/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/sticky/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/tag/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/tag/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/guide/@vant/weapp/dist/uploader/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@vant/weapp/dist/uploader/index.wxml'] = [$gwx29, './packages/guide/@vant/weapp/dist/uploader/index.wxml'];else __wxAppCode__['packages/guide/@vant/weapp/dist/uploader/index.wxml'] = $gwx29( './packages/guide/@vant/weapp/dist/uploader/index.wxml' );
		__wxAppCode__['packages/guide/@y/captain-weapp/dist/packages/rich-text/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/@y/captain-weapp/dist/packages/rich-text/index.wxml'] = [$gwx29, './packages/guide/@y/captain-weapp/dist/packages/rich-text/index.wxml'];else __wxAppCode__['packages/guide/@y/captain-weapp/dist/packages/rich-text/index.wxml'] = $gwx29( './packages/guide/@y/captain-weapp/dist/packages/rich-text/index.wxml' );
		__wxAppCode__['packages/guide/components/showcase/video/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/video/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/components/showcase/video/index.wxml'] = [$gwx29, './packages/guide/components/showcase/video/index.wxml'];else __wxAppCode__['packages/guide/components/showcase/video/index.wxml'] = $gwx29( './packages/guide/components/showcase/video/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/components/base-info/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/showcase/components/salesman-cube/index","b":"../../../../@vant/weapp/dist/tag/index","c":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/components/base-info/index.wxml'] = [$gwx29, './packages/guide/promote/goods/components/base-info/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/components/base-info/index.wxml'] = $gwx29( './packages/guide/promote/goods/components/base-info/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/components/commission-info/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/showcase/components/salesman-cube/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/components/commission-info/index.wxml'] = [$gwx29, './packages/guide/promote/goods/components/commission-info/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/components/commission-info/index.wxml'] = $gwx29( './packages/guide/promote/goods/components/commission-info/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/components/good-item/index.json'] = {"component":true,"usingComponents":{"a":"../base-info/index","b":"../commission-info/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/components/good-item/index.wxml'] = [$gwx29, './packages/guide/promote/goods/components/good-item/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/components/good-item/index.wxml'] = $gwx29( './packages/guide/promote/goods/components/good-item/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/components/good-list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/empty/index","b":"../good-item/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/components/good-list/index.wxml'] = [$gwx29, './packages/guide/promote/goods/components/good-list/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/components/good-list/index.wxml'] = $gwx29( './packages/guide/promote/goods/components/good-list/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/components/ump-tab/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/vant-weapp/dist/tabs/index","b":"/packages/async-main/vant-weapp/dist/tab/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/components/ump-tab/index.wxml'] = [$gwx29, './packages/guide/promote/goods/components/ump-tab/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/components/ump-tab/index.wxml'] = $gwx29( './packages/guide/promote/goods/components/ump-tab/index.wxml' );
		__wxAppCode__['packages/guide/promote/goods/index.json'] = {"navigationBarTitleText":"推广商品","usingComponents":{"a":"../../@vant/weapp/dist/sticky/index","b":"../../../async-main/@vant/weapp/dist/icon/index","c":"../../../async-main/@vant/weapp/dist/toast/index","d":"./components/ump-tab/index","e":"./components/good-list/index","f":"/pages/common/page-container/index","g":"../../@vant/weapp/dist/search/index","h":"../../../async-main/vant-weapp/dist/tabs/index","i":"../../../async-main/vant-weapp/dist/tab/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","h":"_","i":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/promote/goods/index.wxml'] = [$gwx29, './packages/guide/promote/goods/index.wxml'];else __wxAppCode__['packages/guide/promote/goods/index.wxml'] = $gwx29( './packages/guide/promote/goods/index.wxml' );
		__wxAppCode__['packages/guide/task/moments/components/data-overview-card/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/moments/components/data-overview-card/index.wxml'] = [$gwx29, './packages/guide/task/moments/components/data-overview-card/index.wxml'];else __wxAppCode__['packages/guide/task/moments/components/data-overview-card/index.wxml'] = $gwx29( './packages/guide/task/moments/components/data-overview-card/index.wxml' );
		__wxAppCode__['packages/guide/task/moments/components/material/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/moments/components/material/index.wxml'] = [$gwx29, './packages/guide/task/moments/components/material/index.wxml'];else __wxAppCode__['packages/guide/task/moments/components/material/index.wxml'] = $gwx29( './packages/guide/task/moments/components/material/index.wxml' );
		__wxAppCode__['packages/guide/task/moments/components/top-card/index.json'] = {"component":true,"usingComponents":{"a":"../data-overview-card/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/moments/components/top-card/index.wxml'] = [$gwx29, './packages/guide/task/moments/components/top-card/index.wxml'];else __wxAppCode__['packages/guide/task/moments/components/top-card/index.wxml'] = $gwx29( './packages/guide/task/moments/components/top-card/index.wxml' );
		__wxAppCode__['packages/guide/task/moments/index.json'] = {"navigationBarTitleText":"朋友圈任务","usingComponents":{"b":"./components/top-card/index","c":"./components/material/index","d":"../../@vant/weapp/dist/button/index","e":"/@vant/weapp/dist/popup/index","f":"../../@vant/weapp/dist/uploader/index","g":"../../../async-main/@vant/weapp/dist/dialog/index","h":"../../../async-main/@vant/weapp/dist/toast/index","i":"../../../async-main/@vant/weapp/dist/icon/index","j":"/pages/common/page-container/index","_":"../../../../components/_/index"},"componentPlaceholder":{"g":"_","h":"_","i":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/moments/index.wxml'] = [$gwx29, './packages/guide/task/moments/index.wxml'];else __wxAppCode__['packages/guide/task/moments/index.wxml'] = $gwx29( './packages/guide/task/moments/index.wxml' );
		__wxAppCode__['packages/guide/task/process/components/confirm-upload/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/uploader/index","b":"/packages/async-main/@vant/weapp/dist/divider/index","c":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/components/confirm-upload/index.wxml'] = [$gwx29, './packages/guide/task/process/components/confirm-upload/index.wxml'];else __wxAppCode__['packages/guide/task/process/components/confirm-upload/index.wxml'] = $gwx29( './packages/guide/task/process/components/confirm-upload/index.wxml' );
		__wxAppCode__['packages/guide/task/process/components/moments-image-list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/divider/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/components/moments-image-list/index.wxml'] = [$gwx29, './packages/guide/task/process/components/moments-image-list/index.wxml'];else __wxAppCode__['packages/guide/task/process/components/moments-image-list/index.wxml'] = $gwx29( './packages/guide/task/process/components/moments-image-list/index.wxml' );
		__wxAppCode__['packages/guide/task/process/components/process-block/index.json'] = {"component":true,"usingComponents":{"a":"../text-link-copy/index","b":"../send-moments-task/index","c":"../moments-image-list/index","d":"../confirm-upload/index","e":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/components/process-block/index.wxml'] = [$gwx29, './packages/guide/task/process/components/process-block/index.wxml'];else __wxAppCode__['packages/guide/task/process/components/process-block/index.wxml'] = $gwx29( './packages/guide/task/process/components/process-block/index.wxml' );
		__wxAppCode__['packages/guide/task/process/components/send-moments-task/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/divider/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/components/send-moments-task/index.wxml'] = [$gwx29, './packages/guide/task/process/components/send-moments-task/index.wxml'];else __wxAppCode__['packages/guide/task/process/components/send-moments-task/index.wxml'] = $gwx29( './packages/guide/task/process/components/send-moments-task/index.wxml' );
		__wxAppCode__['packages/guide/task/process/components/text-link-copy/index.json'] = {"component":true,"usingComponents":{"a":"../../../moments/components/material/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/components/text-link-copy/index.wxml'] = [$gwx29, './packages/guide/task/process/components/text-link-copy/index.wxml'];else __wxAppCode__['packages/guide/task/process/components/text-link-copy/index.wxml'] = $gwx29( './packages/guide/task/process/components/text-link-copy/index.wxml' );
		__wxAppCode__['packages/guide/task/process/index.json'] = {"navigationBarTitleText":"发朋友圈任务","usingComponents":{"a":"./components/process-block/index","b":"../../../async-main/@vant/weapp/dist/dialog/index","c":"../../../async-main/@vant/weapp/dist/toast/index","d":"/pages/common/page-container/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/task/process/index.wxml'] = [$gwx29, './packages/guide/task/process/index.wxml'];else __wxAppCode__['packages/guide/task/process/index.wxml'] = $gwx29( './packages/guide/task/process/index.wxml' );
		__wxAppCode__['packages/guide/zone/components/clamp/index.json'] = {"component":true,"usingComponents":{"a":"../../../@y/captain-weapp/dist/packages/rich-text/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/components/clamp/index.wxml'] = [$gwx29, './packages/guide/zone/components/clamp/index.wxml'];else __wxAppCode__['packages/guide/zone/components/clamp/index.wxml'] = $gwx29( './packages/guide/zone/components/clamp/index.wxml' );
		__wxAppCode__['packages/guide/zone/components/feed-item/components/gallery/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/components/feed-item/components/gallery/index.wxml'] = [$gwx29, './packages/guide/zone/components/feed-item/components/gallery/index.wxml'];else __wxAppCode__['packages/guide/zone/components/feed-item/components/gallery/index.wxml'] = $gwx29( './packages/guide/zone/components/feed-item/components/gallery/index.wxml' );
		__wxAppCode__['packages/guide/zone/components/feed-item/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/showcase/video/index","b":"./components/gallery/index","c":"../clamp/index","d":"../linked-goods/index","e":"../linked-url/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/components/feed-item/index.wxml'] = [$gwx29, './packages/guide/zone/components/feed-item/index.wxml'];else __wxAppCode__['packages/guide/zone/components/feed-item/index.wxml'] = $gwx29( './packages/guide/zone/components/feed-item/index.wxml' );
		__wxAppCode__['packages/guide/zone/components/linked-goods/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/components/linked-goods/index.wxml'] = [$gwx29, './packages/guide/zone/components/linked-goods/index.wxml'];else __wxAppCode__['packages/guide/zone/components/linked-goods/index.wxml'] = $gwx29( './packages/guide/zone/components/linked-goods/index.wxml' );
		__wxAppCode__['packages/guide/zone/components/linked-url/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/components/linked-url/index.wxml'] = [$gwx29, './packages/guide/zone/components/linked-url/index.wxml'];else __wxAppCode__['packages/guide/zone/components/linked-url/index.wxml'] = $gwx29( './packages/guide/zone/components/linked-url/index.wxml' );
		__wxAppCode__['packages/guide/zone/material/components/list/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/feed-item/index","b":"../../../../@vant/weapp/dist/button/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/material/components/list/index.wxml'] = [$gwx29, './packages/guide/zone/material/components/list/index.wxml'];else __wxAppCode__['packages/guide/zone/material/components/list/index.wxml'] = $gwx29( './packages/guide/zone/material/components/list/index.wxml' );
		__wxAppCode__['packages/guide/zone/material/index.json'] = {"navigationBarTitleText":"素材中心","usingComponents":{"a":"./components/list/index","b":"/pages/common/page-container/index","c":"../../@vant/weapp/dist/search/index","d":"../../../async-main/vant-weapp/dist/tabs/index","e":"../../../async-main/vant-weapp/dist/tab/index","f":"/@vant/weapp/dist/popup/index","g":"../../../async-main/@vant/weapp/dist/dialog/index","h":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"d":"_","e":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/guide/zone/material/index.wxml'] = [$gwx29, './packages/guide/zone/material/index.wxml'];else __wxAppCode__['packages/guide/zone/material/index.wxml'] = $gwx29( './packages/guide/zone/material/index.wxml' );
	
	define("packages/guide/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[20],exports.modules={"0zGs":function(e,t,a){a.d(t,"a",function(){return o});var r=a("Fcif"),i=a("2wjL"),n=a("CyvA"),o=e=>{var{alias:t,materialType:a,kdtId:o,noteType:s,rawLink:c}=e,u=n.a.feature,d=n.c.NOTE===a&&s===n.d.MP_ARTICLE,l={alias:t};return d?(u=n.a.mpArticle,l={noteAlias:t}):n.c.NOTE===a&&(u=n.a.note,l={noteAlias:t}),{url:d?c:i.a.add(u.h5Url,Object(r.a)({},l,{sub_kdt_id:o})),weappUrl:i.a.add(u.weappUrl,l)}}},"2nv8":function(e,t,a){var r=a("Fcif"),i=a("+I+c"),n=a("OKMq"),o=["taskMomentsDTO"],s={QUERY_GUIDE_MOMENTS_CONTENT:(e,t)=>Object(n.b)(t).then(t=>{var{taskMomentsDTO:a={}}=t,n=Object(i.a)(t,o),s=Object(r.a)({},a,n);return e.commit("SET_MOMENTS_TASK_DETAIL",s)})},c={SET_ENCODED_IMAGES(e,t){e.encodedImages=t},SET_MOMENTS_TASK_DETAIL(e,t){e.taskDetail=Object(r.a)({},e.taskDetail,t)}};t.a={name:"MOMENTS_TASK",namespaced:!0,state:{encodedImages:[],taskDetail:{submitType:1}},actions:s,mutations:c}},"3Bd7":function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"f",function(){return i}),a.d(t,"e",function(){return n}),a.d(t,"d",function(){return o}),a.d(t,"c",function(){return s}),a.d(t,"h",function(){return c}),a.d(t,"a",function(){return u}),a.d(t,"g",function(){return d});var r={[1]:e=>"/packages/paidcontent/column/index?alias="+e,[2]:e=>"/packages/paidcontent/content/index?alias="+e,[3]:e=>"/packages/paidcontent/rights/index?alias="+e,[4]:e=>"/packages/paidcontent/live/index?alias="+e,[5]:e=>"/packages/punch/activity/index?alias="+e,[9]:e=>"/packages/new-punch/introduction/index?alias="+e},i={UMP_TYPE:1,COMMISSION_TYPE:2,SOLDNUM_TYPE:3,NEWEST_TYPE:4,PRICE_TYPE:5},n=[{title:"销量",bizType:i.SOLDNUM_TYPE},{title:"营销",bizType:i.UMP_TYPE},{title:"佣金",bizType:i.COMMISSION_TYPE},{title:"上新",bizType:i.NEWEST_TYPE},{title:"价格",bizType:i.PRICE_TYPE}],o={ASC:"asc",DESC:"desc"},s={[o.ASC]:"升序",[o.DESC]:"降序"},c={GROUPON:4,SECKILL:6,TIME_LIMITED_DISCOUNT:11,HELPCUT:21},u=[{title:"全部",activityType:0},{title:"拼团",activityType:c.GROUPON},{title:"限时折扣",activityType:c.TIME_LIMITED_DISCOUNT},{title:"秒杀",activityType:c.SECKILL},{title:"砍价",activityType:c.HELPCUT}],d=1},"6WtF":function(e,t,a){var r=a("Fcif"),i=a("DXKY");t.a=Object(r.a)({},i.a)},ABbl:function(e,t,a){a.d(t,"a",function(){return i});var r=a("1Uvd");Object(r.a)(8);var i=function(e){return e=(e=e.replace(/</g,"&lt;")).replace(/</g,"&gt;")}},CyvA:function(e,t,a){a.d(t,"c",function(){return i}),a.d(t,"d",function(){return n}),a.d(t,"b",function(){return o}),a.d(t,"a",function(){return s}),a.d(t,"e",function(){return u});var r=a("PWVQ"),i={PICTURE:0,VIDEO:1,ARTICLE:2,NOTE:3},n={UP_NEW:"up_new",SHOP_KEEPER:"shop_keeper",SHOP_ARTICLE:"shop_circle",SINGLE_PROD_INTRO:"single_prod_intro",MP_ARTICLE:"mp_article"},o=[{title:"全部",key:"all",materialTypes:[i.PICTURE,i.VIDEO,i.ARTICLE,i.NOTE]},{title:"图片",key:"pic",materialTypes:[i.PICTURE]},{title:"视频",key:"video",materialTypes:[i.VIDEO]},{title:"文章",key:"article",materialTypes:[i.ARTICLE]},{title:"笔记",key:"note",materialTypes:[i.NOTE]}],s={note:{h5Url:"https://h5.youzan.com/wscshop/shopnote/detail",weappUrl:"/packages/shop/shopnote/detail/index"},feature:{h5Url:"https://h5.youzan.com/wscshop/showcase/feature",weappUrl:"/packages/home/feature/index"},featureV2:{h5Url:"/v2/feature",weappUrl:"/pages/home/feature/index"},mpArticle:{h5Url:"",weappUrl:"/packages/shop/shopnote/mparticle/detail/index"}},c={[i.NOTE]:"SHOP_NOTE",[i.ARTICLE]:"ESSAY"},u=(Object(r.f)(c),"shoppingGuide")},"D+pN":function(e,t,a){a.d(t,"a",function(){return o});var r=a("Fcif"),i=a("HtxD"),n={visitPerformanceAmount:{title:"任务业绩(元)",subPath:"return-visit-result",order:1,type:i.k.Earning},visitCommissionAmount:{title:"任务提成(元)",subPath:"return-visit-result",order:2,type:i.k.Earning},likeCount:{title:"企微朋友圈点赞数",subPath:"return-visit-result",order:3,type:i.k.Interaction},commentCount:{title:"企微朋友圈评论数",subPath:"return-visit-result",order:4,type:i.k.Interaction},contentClickPv:{title:"客户访问次数",subPath:"return-visit-result",order:5,type:i.k.Content},contentClickUv:{title:"客户访问人数",subPath:"return-visit-result",order:6,type:i.k.Content},newCustomerCount:{title:"新增专属客户(人)",subPath:"return-visit-result",order:7,type:i.k.Customer},renewalCustomerCount:{title:"延长专属关系(人)",subPath:"return-visit-result",order:8,type:i.k.Customer}};function o(e){return Object.entries(e).map(e=>{var[t,a]=e;return Object(r.a)({},n[t],{count:a})})}},Gc2M:function(e,t,a){a.d(t,"e",function(){return E}),a.d(t,"c",function(){return P}),a.d(t,"a",function(){return y}),a.d(t,"d",function(){return b}),a.d(t,"b",function(){return C}),a.d(t,"f",function(){return I});var r=a("Fcif"),i=a("a1Mm"),n=a("wV5I"),o=a("HtxD"),s=a("PWVQ"),c=a("CyvA"),u=a("3Bd7");function d(e){return"/pages/goods/detail/index?alias="+e}function l(e){var{goodsType:t,owlType:a,owlAlias:r,alias:i}=e;return 31==+t?function(e,t){return(u.b[e]||d)(t)}(+a,r):d(i)}var p=a("WOkX"),g=a("tuFO"),m=a.n(g),f=a("2wjL"),h=a("3tyi"),O=getApp();function T(e){var{material:t,err:a}=e||{};t&&(e.material=Object(h.a)(t,["id","postImgs","isImgNeedCode","materialShortCode","codeType"]));try{if(a){var r=a;a instanceof Error?r=a.toString():a instanceof Object&&(r=JSON.stringify(a)),e.err=r}}catch(e){}return e}function _(e){var{materialType:t,featureMaterial:a,shopNoteMaterial:r,name:i}=e;if(t===c.c.NOTE){var{title:n}=r,{description:o}=r;return n||(n=o.slice(0,40),o.length>40?n+"...":n)}return t===c.c.ARTICLE?a.title:i}function v(e){var{materialType:t,shopNoteMaterial:a,textContent:r}=e;return t===c.c.NOTE?a.description:r}function E(e){void 0===e&&(e={});var{featureMaterial:t,shopNoteMaterial:a,materialType:i,linkMaterial:n={},noteType:o,linkUrl:s}=e;return i===c.c.NOTE?Object(r.a)({},a,{noteType:o||n.noteType,rawLink:s||n.rawLink}):i===c.c.ARTICLE?t:void 0}function P(e,t){var a,{sl:n}=t,{id:u,itemMaterialDTO:d,imageMaterialDTOs:g=[],videoMaterialDTO:m={},featureMaterial:f={},shopNoteMaterial:h={},codeFeatureMaterial:O,usedNum:T,kdtId:P,codeType:y,codeStyle:b,showSharer:C,materialType:I,name:k,textContent:S="",materialShortCode:D=""}=e;if(d){var{join:A,alias:M,goodsType:j,owlAlias:N,owlType:w}=d||{};a=l({alias:M,goodsType:j,owlAlias:N,owlType:w}),A&&(a=Object(p.a)({url:a,sls:n}))}var x=function(e){var{materialType:t,featureMaterial:a,shopNoteMaterial:r,imageMaterialDTOs:n}=e;return t===c.c.ARTICLE?Object(s.b)(a).map(e=>Object(i.a)(e)):t===c.c.NOTE?Object(s.d)(r).map(e=>Object(i.a)(e)):(n||[]).map(e=>Object(i.a)(e.url))}({materialType:I,featureMaterial:f,shopNoteMaterial:h,imageMaterialDTOs:g}),U={id:u,formatTitle:_({materialType:I,featureMaterial:f,shopNoteMaterial:h,name:k}),formatText:v({materialType:I,shopNoteMaterial:h,textContent:S}),videoData:{video:{video_id:m.id,cover_url:m.coverUrl,coverHeight:m.coverHeight,coverWidth:m.coverWidth}},item:d&&{goodsInfo:Object(r.a)({},d,{title:d.itemName,image:d.pictureUrl,formatGoodsWeappUrl:a})},kdtId:P,codeType:y,codeStyle:b,showSharer:C,formatUsedNum:Object(s.e)(T),formatImageList:x,linkMaterial:E(e),featureMaterial:f,shopNoteMaterial:h,codeFeatureMaterial:O,materialType:I,materialShortCode:D},R=function(e,t){var{sl:a}=t,{codeType:r,codeFeatureMaterial:i,formatImageList:n}=e;return!(!a||!(r!==o.a.FEATURE_WEAPP_CODE&&r!==o.a.FEATURE_CODE||i))&&!(!r||r===o.a.NOT_CODE||!n.length)}(U,t);return U.isImgNeedCode=R,U.posterImgs=(x||[]).map(e=>R?{loading:!1,originImg:e}:{img:e}),U}function y(e,t){return f.a.add(e,{from_params:Object(p.b)({oldFromParamsData:{task_short_code:t,sales_id:O.getBuyerId()}})})}function b(e,t){var a,{item:i,codeType:n,codeFeatureMaterial:s,materialShortCode:c,codeStyle:u,showSharer:d}=e,{sl:l,guideInfo:g}=t,{shop_name:f}=O.getShopInfoSync(),h=O.getKdtId(),T="",_="",v=o.f.H5,E={};switch(n){case o.a.SHOP_WEAPP_CODE:v=o.f.WEAPP,_=f,T="pages/common/blank-page/index",E=Object(r.a)({kdtId:h,page:"/pages/home/dashboard/index",guestKdtId:h},Object(p.c)({sl:l,oldFromParamsData:{task_short_code:c,sales_id:O.getBuyerId()}}));break;case o.a.SHOP_CODE:_=f,T=m()("/wscshop/showcase/homepage?kdt_id="+h,"h5",h);break;case o.a.GOODS_WEAPP_CODE:v=o.f.WEAPP,_=null==i?void 0:i.goodsInfo.title,T="pages/common/blank-page/index",E=Object(r.a)({kdtId:h,page:"pages/goods/detail/index",guestKdtId:h,alias:null==i?void 0:i.goodsInfo.alias},Object(p.c)({sl:l,oldFromParamsData:{task_short_code:c,sales_id:O.getBuyerId()}}));break;case o.a.GOODS_CODE:_=null==i?void 0:i.goodsInfo.title,T=m()("wscgoods/detail/"+(null==i?void 0:i.goodsInfo.alias),"h5",h);break;case o.a.FEATURE_CODE:_=s.title,T=m()("/v2/feature/"+(null==s?void 0:s.alias),"h5",h);break;case o.a.FEATURE_WEAPP_CODE:v=o.f.WEAPP,_=s.title,T="pages/common/blank-page/index",E=Object(r.a)({kdtId:h,page:"pages/home/feature/index",guestKdtId:h,alias:null==s?void 0:s.alias},Object(p.c)({sl:l,oldFromParamsData:{task_short_code:c,sales_id:O.getBuyerId()}}));}var P=y(T,c);return{kdtId:h,type:"material",title:_,url:Object(p.a)({url:P,sl:l,kdtId:h}),page:null==(a=T.split("?"))?void 0:a[0],scene:JSON.stringify(E),platform:v,codeStyle:u,showSharer:d,guideInfo:g}}function C(e,t,a){var i=e.posterImgs[t];e.posterImgs[t]=Object(r.a)({},i,a)}var I={logGetAllPosterAsyncFail:function(e){void 0===e&&(e={}),Object(n.g)({level:"warn",msg:"[wsc素材]获取全部海报异步绘制失败:getPosterImgs",extra:T(e)})},logGetSinglePosterHitCache:function(e){void 0===e&&(e={}),Object(n.g)({level:"info",msg:"[wsc素材]异步海报绘制命中内存缓存:getSinglePoster",extra:T(e)})},logGetSinglePosterNeedPoll:function(e){void 0===e&&(e={}),Object(n.g)({level:"info",msg:"[wsc素材]异步海报绘制需要轮询:getSinglePoster",extra:T(e)})},logGetPosterAsyncFail:function(e){void 0===e&&(e={}),Object(n.g)({level:"warn",msg:"[wsc素材]异步海报绘制提交失败:getSinglePoster",extra:T(e)})},logGetPosterResultTime:(e,t)=>{Object(n.g)({level:"info",msg:"[wsc素材]轮询海报绘制结果耗时: "+e,extra:{redisKey:t}})},logGetPosterResultFail:function(e){void 0===e&&(e={}),Object(n.g)({level:"warn",msg:"[wsc素材]轮询海报绘制结果失败",extra:T(e)})},logGetPosterResultTimeout:function(e){void 0===e&&(e={}),Object(n.g)({level:"warn",msg:"[wsc素材]轮询海报绘制结果1min超时",extra:T(e)})},logImgDownloadFail:function(e){void 0===e&&(e={}),Object(n.g)({level:"warn",msg:"[wsc素材]图片下载失败",extra:T(e)})}}},HtxD:function(e,t,a){a.d(t,"d",function(){return r}),a.d(t,"g",function(){return i}),a.d(t,"l",function(){return n}),a.d(t,"c",function(){return o}),a.d(t,"a",function(){return s}),a.d(t,"h",function(){return c}),a.d(t,"i",function(){return u}),a.d(t,"j",function(){return d}),a.d(t,"b",function(){return l}),a.d(t,"e",function(){return p}),a.d(t,"f",function(){return g}),a.d(t,"k",function(){return m});var r="MOMENT_TASK_CLICKED_MAP",i="PROCESS_STEP",n="/pages/common/webview-page/index",o={WxWork:"MOMENTS_QW",WeChat:"MOMENTS_WX"},s={SHOP_WEAPP_CODE:1,SHOP_CODE:2,GOODS_WEAPP_CODE:3,GOODS_CODE:4,NOT_CODE:5,FEATURE_WEAPP_CODE:6,FEATURE_CODE:7},c={VISIT:1,ADD_FRIENDS:2,NEW_CUSTOMER:3,CRM_VISIT:4,OLD_CUSTOMER:5,MOMENTS:6},u={FIRST:1,SECOND:2,THIRD:3,FORTH:4},d={[u.FIRST]:"第一步",[u.SECOND]:"第二步",[u.THIRD]:"第三步",[u.FORTH]:"第四步"},l={TextLinkCopy:"TextLinkCopy",MomentsImageList:"MomentsImageList",SendMomentsTask:"SendMomentsTask",ConfirmUpload:"ConfirmUpload"},p={Need:1,NoNeed:0},g={H5:"h5",WEAPP:"weapp",ALIPAY:"aliPay",QQ:"qq",SWANAPP:"swanapp",GUANG:"guang"},m={Earning:"earnings",Interaction:"interaction",Content:"content",Customer:"customer"}},OKMq:function(e,t,a){a.d(t,"c",function(){return o}),a.d(t,"b",function(){return s}),a.d(t,"d",function(){return c}),a.d(t,"e",function(){return u}),a.d(t,"a",function(){return l});var r=a("Fcif"),i=a("jA1y"),n=getApp().request;var o=e=>n({path:"/guide/moments-task/getQueryGuideMomentsTaskOverview.json",data:e,method:"GET"}),s=e=>n({path:"/guide/moments-task/getQueryGuideMomentsContent.json",data:e,method:"GET"}),c=e=>n({path:"/guide/moments-task/postNoticeTaskSuccess.json",data:e,method:"POST"}),u=e=>n({path:"/guide/return-visit/setGuideReceiveUrge.json",data:e});var d,l=(d=0,function e(t,a){return a||(a=t,t="/guide/poster-service/create-poster.json"),Object(i.c)({path:t,query:a}).catch(i=>0===d?(d=1,e(t,Object(r.a)({},a,{retry:d}))):Promise.reject(i))})},"OQ/S":function(e,t,a){a.d(t,"b",function(){return n}),a.d(t,"d",function(){return o}),a.d(t,"a",function(){return s}),a.d(t,"c",function(){return f});var r=a("Fcif"),i=a("3Bd7");function n(e){return Object(r.a)({},e,{goodsActivityInfo:{activityId:e.activityId,activityName:e.activityName,activityType:e.activityType,price:e.price},goodsPrice:{maxOriginPrice:e.maxOriginPrice,minOriginPrice:e.minOriginPrice,maxPrice:e.maxPrice,minPrice:e.minPrice},img:e.pic,path:e.weappUrl,goodsMainPictures:JSON.parse(e.picture||"[]")})}function o(e){var{goodsAlias:t,activityAlias:a,activityType:r}=e||{},n="/pages/goods/detail/index?alias="+t;return r===i.h.SECKILL&&(n+="&umpType=seckill&activityType=seckill&umpAlias="+a),n}function s(e){return+function(e){return Number(e/100).toFixed(2)}(e)}function c(e,t,a){return t||a?""+e+[t,a].filter(e=>!!e).join("；"):""}function u(e,t){return c("佣金金额：",+t>0?"销售导购 ￥"+s(t):"",+e>0?"专属导购 ￥"+s(e):"")}var d={fixed_amount_per:u,fixed_amount:u,percentage:function(e,t){return c("佣金比例：",+t>0?"销售导购 "+s(t)+"%":"",+e>0?"专属导购 "+s(e)+"%":"")}},l=1,p=0,g=1,m=2;function f(e){var{commissionType:t,bindRelationCommissionValue:a,orderCommissionValue:r,profitDimension:i,isCustom:n,rate:o,constantCommission:c}=e||{};return i===l?"":t?d[t](a,r):(n===g||n===p)&&+o>0?"佣金比例："+s(o)+"%":n===m&&+c>0?"佣金金额：￥"+s(c):""}},PWVQ:function(e,t,a){a.d(t,"c",function(){return n}),a.d(t,"b",function(){return o}),a.d(t,"d",function(){return s}),a.d(t,"f",function(){return c}),a.d(t,"a",function(){return l}),a.d(t,"e",function(){return p});var r=a("1Uvd"),i=Object(r.a)(8),n=e=>{var{materialId:t,spm:a}=e;return a+"."+t+"~goods.1~1~"+i};function o(e){var{coverUrl:t}=e;return t?[t]:[]}function s(e){return e.coverPhotos&&e.coverPhotos.length?e.coverPhotos:e.coverUrl?[e.coverUrl]:e.noteItemBriefInfos&&e.noteItemBriefInfos.length?[e.noteItemBriefInfos[0].imageUrl]:[]}function c(e){return Object.keys(e).reduce((t,a)=>(t[e[a]]=a,t),{})}var u=1,d=3,l=e=>(e=>e===u||e===d)(e);function p(e){if((e=e||0)<=9999)return e;var t=e/1e4;return t<1.1?"1万":t.toFixed(1)+"万"}},Sk1P:function(e,t,a){a.d(t,"a",function(){return u});var r=a("Fcif"),i=a("xqQ2"),n=a("Yt9W"),o=getApp(),s={kdtId:o.getKdtId(),type:"weapp",buyerId:o.getBuyerId()},c=new i.a({batch:!0,plat:{yai:"shop_guide_c",st:"weapp"}});Object(n.g)(c);var u=function(e,t){var a;void 0===t&&(t={});var i,{sl:n=""}=t,{params:u={}}=e;(e.params=Object(r.a)({},s,u,t,{sl:n}),null!=(a=c.getLogParams())&&a.user.buyer_id)||c.setUser(null==(i=o.logger.getGlobal())?void 0:i.user);c.log(Object(r.a)({},e,{durl:o.logger.durl}))}},YExq:function(e,t,a){a.d(t,"a",function(){return u}),a.d(t,"f",function(){return d}),a.d(t,"e",function(){return l}),a.d(t,"c",function(){return p}),a.d(t,"d",function(){return g}),a.d(t,"b",function(){return m});var r=a("Fcif"),i=a("OPDa"),n=a("3Bd7"),o=a("Sk1P"),s={enterPage:{et:"display",ei:"enterpage",en:"浏览页面",pt:"salesGoods"},scanClick:{et:"click",ei:"gzt_splb_scan_code_click",en:"推广商品列表页点击扫码",pt:"salesGoods"},tabClick:{et:"click",ei:"guide_promote_goods_tab_click",en:"导购推广商品tab点击",pt:"salesGoods"},searchClick:{et:"click",ei:"guide_search_promote_goods",en:"导购搜索推广商品",pt:"salesGoods"},promoteBtnClick:{et:"click",ei:"guide_promote_goods_promote_btn_click",en:"导购推广商品按钮点击",pt:"salesGoods"},hitGoodsListCache:{et:"view",ei:"hit_guide_promote_goods_cache",en:"命中推广商品第一屏缓存数据",pt:"salesGoods"}};function c(e){var{bizType:t,title:a,sortType:i,activityType:o,activityTypeTabName:s}=e,c={tab_name:"「"+a+"」tab",tab_type:t};if(t===n.f.PRICE_TYPE){var u=a+"-"+n.c[i]+"}";c=Object(r.a)({},c,{tab_name:"「"+u+"」tab",sort_type:i})}else t===n.f.UMP_TYPE&&(c.activity_type=o,c.activity_type_tab_name=s);return c}function u(){Object(o.a)(s.enterPage,{spm:i.a.getSpm()})}function d(e){var t=c(e);Object(o.a)(s.tabClick,t)}function l(e){Object(o.a)(s.searchClick,e)}function p(e){var{profitDesc:t}=e,a=c(e);Object(o.a)(s.promoteBtnClick,Object(r.a)({},a,{profit_desc:t}))}function g(e){Object(o.a)(s.scanClick,e)}function m(){Object(o.a)(s.hitGoodsListCache)}},bksJ:function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"a",function(){return i});var r={BarCode:"barCode",QrCode:"qrCode",Datamatrix:"datamatrix",Pdf417:"pdf417"},i={Default:"scanCode:fail",Cancel:"scanCode:fail cancel"}},"de+K":function(e,t,a){var r=a("Fcif"),i=a("3mrM"),n=a("Sk1P"),o=new i.a((e,t)=>{var{logData:a,params:i={}}=t;Object(n.a)(a,Object(r.a)({},i,{time_difference:e}))});t.a=o},dkzL:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"b",function(){return n});var r="guideMaterialCenter",i={enterPage:{et:"display",ei:"enterpage",en:"浏览页面",pt:r},shareClick:{et:"click",ei:"gzt_materialcenter_fpyq_click",en:"点击去分享按钮",pt:r},materialDetailClick:{et:"click",ei:"gzt_materialcenter_detail_click",en:"点击查看详情",pt:r},processShareData:{et:"view",ei:"gzt_materialcenter_process_share_data",en:"处理分享的素材",pt:r},hitMaterialListCache:{et:"view",ei:"hit_guide_material_cache",en:"命中素材中心第一屏缓存数据",pt:r}},n={PROCESS_SHARE_DATA:"PROCESS_SHARE_DATA"}},eJN4:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"b",function(){return n});var r=getApp();function i(){return r.request({path:"/guide/goods/getCommissionRuleType.json",method:"GET"}).catch(()=>({showCommission:!0}))}function n(e){return r.request({path:"/guide/goods/listGoods.json",data:e,method:"GET"})}},r9N6:function(e,t,a){var r=a("HtxD"),i=a("w2Y9"),n=a.n(i),o=a("tuFO"),s=a.n(o),c=a("OKMq"),u=getApp();t.a=Behavior({methods:{async paintPosters(){var{taskDetail:e}=this.data,{photoUrlList:t=[]}=e;if(t.length)try{wx.showLoading();var a=(await this.handleImgCode(t)).map(e=>e.value||e);this.$commit("MOMENTS_TASK/SET_ENCODED_IMAGES",a),this.triggerEvent("updateRenderFlag",!0),wx.hideLoading()}catch(e){throw wx.hideLoading(),wx.showToast({title:"获取内容失败",icon:"error"}),new Error("获取内容失败")}},getGoodsAlias(){var{materialGoods:e={}}=this.data.taskDetail,{goodsUrl:t,alias:a}=e;return a||(t?t.split("?")[0].split("/").pop():"")},getFeatureAlias(){var{featureMaterial:e={}}=this.data.taskDetail;return e.alias},handleImgCode(e){void 0===e&&(e=[]);var{materialGoods:t={},imageWithWaterList:a=[]}=this.data.taskDetail,{goodsName:i}=t,{shop_name:o}=u.getShopInfoSync(),d=u.getKdtId();if(a.length)return a;var l=e.map(e=>{var t,a,{codeUrl:u,codeType:l,photoUrl:p,photoName:g}=e,m="",f="",h=r.f.H5,O={};switch(Number(l)){case r.a.SHOP_WEAPP_CODE:h=r.f.WEAPP,f=o,m="pages/common/blank-page/index",O={kdtId:d,page:"/pages/home/dashboard/index",guestKdtId:d,from_params:n.a.get("from_params",u),is_share:n.a.get("is_share",u)};break;case r.a.SHOP_CODE:f=o,m=s()("wscshop/showcase/homepage"+this.getQueryString(u),"h5",d);break;case r.a.GOODS_WEAPP_CODE:h=r.f.WEAPP,f=i,m="pages/common/blank-page/index",O={kdtId:d,page:"pages/goods/detail/index",guestKdtId:d,from_params:n.a.get("from_params",u),is_share:n.a.get("is_share",u),alias:this.getGoodsAlias()};break;case r.a.GOODS_CODE:f=i,m=u;break;case r.a.FEATURE_CODE:f=g,m=u;break;case r.a.FEATURE_WEAPP_CODE:h=r.f.WEAPP,f=g,m="pages/common/blank-page/index",O={kdtId:d,page:"pages/home/feature/index",guestKdtId:d,alias:this.getFeatureAlias(),from_params:n.a.get("from_params",u),is_share:n.a.get("is_share",u)};break;default:return p;}var T=(null==(t=f)?void 0:t.length)>15?f.substr(0,15)+"...":f;return Object(c.a)({kdtId:d,type:"material",backgroundImg:p,title:T,url:m,page:null==(a=m.split("?"))?void 0:a[0],scene:JSON.stringify(O),platform:h})});return Promise.all(l)},getQueryString(e){if(!e||-1===e.indexOf("?"))return"";var t=u.getKdtId(),a=e.split("?")[1];return a=n.a.remove(a,"kdt_id"),"?"+(a=n.a.add(a,{kdt_id:t}))}}})},wV5I:function(e,t,a){a.d(t,"c",function(){return o}),a.d(t,"h",function(){return s}),a.d(t,"a",function(){return c}),a.d(t,"f",function(){return u}),a.d(t,"i",function(){return d}),a.d(t,"b",function(){return l}),a.d(t,"d",function(){return p}),a.d(t,"g",function(){return g}),a.d(t,"e",function(){return m});var r=a("Fcif"),i=a("jA1y"),n=getApp().request;function o(e){return n({path:"/guide/material/listMaterialPagedByConditionV2.json",data:e,method:"POST"})}function s(e){return n({path:"/guide/material/queryMaterialDetail.json",data:e,method:"GET"})}var c=e=>n({path:"/guide/zone/check-moments-access-and-get-baseinfo.json",data:e}),u=e=>n({path:"/guide/zone/getShortUrl.json",data:e}),d=e=>n({path:"/guide/zone/recordShareData.json",method:"POST",data:e});function l(e){return Object(i.c)({path:"/guide/poster-service/create-poster-async-v2.json",method:"POST",data:e})}function p(e){return n({path:"/guide/poster-service/get-poster-result.json",data:e})}function g(e){return n({path:"/guide/common/log.json",method:"POST",data:e})}function m(e){return n({path:"/guide/poster-service/getShoppingGuide.json",data:e})}var f;f=0}}; 
 			}); 
		__wxRoute = 'packages/guide/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/button/index.js';	define("packages/guide/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/cell/index.js';	define("packages/guide/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/field/index.js';	define("packages/guide/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/image/index.js';	define("packages/guide/@vant/weapp/dist/image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CjiW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CjiW:function(e,o,a){a.r(o);var r=a("py6f"),l=a("TzfB");Object(r.a)({mixins:[l.a],classes:["custom-class","loading-class","error-class","image-class"],props:{src:{type:String,observer(){this.setData({error:!1,loading:!0})}},round:Boolean,width:null,height:null,radius:null,lazyLoad:Boolean,useErrorSlot:Boolean,useLoadingSlot:Boolean,showMenuByLongpress:Boolean,fit:{type:String,value:"fill"},webp:{type:Boolean,value:!1},showError:{type:Boolean,value:!0},showLoading:{type:Boolean,value:!0}},data:{error:!1,loading:!0,viewStyle:""},methods:{onLoad(e){this.setData({loading:!1}),this.$emit("load",e.detail)},onError(e){this.setData({loading:!1,error:!0}),this.$emit("error",e.detail)},onClick(e){this.$emit("click",e.detail)}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/image/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/search/index.js';	define("packages/guide/@vant/weapp/dist/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k83E",Object.assign({},require("~/v.js").modules,{k83E:function(e,t,a){a.r(t);var l=a("py6f"),i=a("ECkf");Object(l.a)({field:!0,classes:["field-class","input-class","cancel-class"],props:{value:{type:String,value:""},label:String,focus:Boolean,error:Boolean,disabled:Boolean,readonly:Boolean,inputAlign:String,showAction:Boolean,useActionSlot:Boolean,useLeftIconSlot:Boolean,useRightIconSlot:Boolean,leftIcon:{type:String,value:"search"},rightIcon:String,placeholder:String,placeholderStyle:String,actionText:{type:String,value:"取消"},background:{type:String,value:"#ffffff"},maxlength:{type:Number,value:-1},shape:{type:String,value:"square"},clearable:{type:Boolean,value:!0},clearTrigger:{type:String,value:"focus"},clearIcon:{type:String,value:"clear"},cursorSpacing:{type:Number,value:0}},methods:{onChange(e){Object(i.d)()&&this.setData({value:e.detail}),this.$emit("change",e.detail)},onCancel(){setTimeout(()=>{Object(i.d)()&&this.setData({value:""}),this.$emit("cancel"),this.$emit("change","")},200)},onSearch(e){this.$emit("search",e.detail)},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){this.$emit("blur",e.detail)},onClear(e){this.$emit("clear",e.detail)},onClickInput(e){this.$emit("click-input",e.detail)}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/search/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/sticky/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/sticky/index.js';	define("packages/guide/@vant/weapp/dist/sticky/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AlC/",Object.assign({},require("~/v.js").modules,{"AlC/":function(e,t,r){r.r(t);var i=r("6MKc"),o=r("py6f"),a=r("6S0u");function s(e){var{vanPageScroller:t=[]}=Object(i.e)();t.forEach(t=>{"function"==typeof t&&t(e)})}var l;Object(o.a)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer(e){this.onScroll({scrollTop:e})}}},mixins:[(l=function(e){null==this.data.scrollTop&&this.onScroll(e)},Behavior({attached(){var e=Object(i.e)();if(Object(i.i)(e)){var t=l.bind(this),{vanPageScroller:r=[]}=e;Object(a.c)(e.onPageScroll)&&e.onPageScroll!==s&&r.push(e.onPageScroll.bind(e)),r.push(t),e.vanPageScroller=r,e.onPageScroll=s,this._scroller=t}},detached(){var e=Object(i.e)();if(Object(i.i)(e)&&Object(i.i)(e.vanPageScroller)){var{vanPageScroller:t}=e,r=t.findIndex(e=>e===this._scroller);r>-1&&e.vanPageScroller.splice(r,1),this._scroller=void 0}}}))],data:{height:0,fixed:!1,transform:0},mounted(){this.onScroll()},methods:{onScroll(e){var{scrollTop:t}=void 0===e?{}:e,{container:r,offsetTop:o,disabled:s}=this.data;s?this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=t||this.scrollTop,"function"!=typeof r?Object(i.f)(this,".van-sticky").then(e=>{Object(a.b)(e)&&(e.width||e.height)&&(o>=e.top?(this.setDataAfterDiff({fixed:!0,height:e.height}),this.transform=0):this.setDataAfterDiff({fixed:!1}))}):Promise.all([Object(i.f)(this,".van-sticky"),this.getContainerRect()]).then(e=>{var[t,r]=e;o+t.height>r.height+r.top?this.setDataAfterDiff({fixed:!1,transform:r.height-t.height}):o>=t.top?this.setDataAfterDiff({fixed:!0,height:t.height,transform:0}):this.setDataAfterDiff({fixed:!1,transform:0})}).catch(()=>{}))},setDataAfterDiff(e){wx.nextTick(()=>{var t=Object.keys(e).reduce((t,r)=>(e[r]!==this.data[r]&&(t[r]=e[r]),t),{});Object.keys(t).length>0&&this.setData(t),this.$emit("scroll",{scrollTop:this.scrollTop,isFixed:e.fixed||this.data.fixed})})},getContainerRect(){var e=this.data.container();return e?new Promise(t=>e.boundingClientRect(t).exec()):Promise.reject(new Error("not found container"))}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/sticky/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/tag/index.js';	define("packages/guide/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/guide/@vant/weapp/dist/uploader/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@vant/weapp/dist/uploader/index.js';	define("packages/guide/@vant/weapp/dist/uploader/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Y6wq",Object.assign({},require("~/v.js").modules,{Y6wq:function(e,t,a){a.r(t);var i=a("py6f"),s=a("6MKc"),r=a("6S0u");function l(e){return null!=e.isImage?e.isImage:e.type?"image"===e.type:!!e.url&&Object(r.d)(e.url)}function n(e){return null!=e.isVideo?e.isVideo:e.type?"video"===e.type:!!e.url&&Object(r.i)(e.url)}function u(e){return e.tempFiles.map(e=>Object.assign(Object.assign({},Object(s.l)(e,["path"])),{type:"image",url:e.tempFilePath||e.path,thumb:e.tempFilePath||e.path}))}function o(e){var{accept:t,multiple:a,capture:i,compressed:r,maxDuration:l,sizeType:n,camera:o,maxCount:c,mediaType:m,extension:p}=e;return new Promise((e,d)=>{switch(t){case"image":s.j?wx.chooseImage({count:a?Math.min(c,9):1,sourceType:i,sizeType:n,success:t=>e(u(t)),fail:d}):wx.chooseMedia({count:a?Math.min(c,9):1,mediaType:["image"],sourceType:i,maxDuration:l,sizeType:n,camera:o,success:t=>e(u(t)),fail:d});break;case"media":wx.chooseMedia({count:a?Math.min(c,9):1,mediaType:m,sourceType:i,maxDuration:l,sizeType:n,camera:o,success:t=>e(function(e){return e.tempFiles.map(t=>Object.assign(Object.assign({},Object(s.l)(t,["fileType","thumbTempFilePath","tempFilePath"])),{type:e.type,url:t.tempFilePath,thumb:"video"===e.type?t.thumbTempFilePath:t.tempFilePath}))}(t)),fail:d});break;case"video":wx.chooseVideo({sourceType:i,compressed:r,maxDuration:l,camera:o,success:t=>e(function(e){return[Object.assign(Object.assign({},Object(s.l)(e,["tempFilePath","thumbTempFilePath","errMsg"])),{type:"video",url:e.tempFilePath,thumb:e.thumbTempFilePath})]}(t)),fail:d});break;default:wx.chooseMessageFile(Object.assign(Object.assign({count:a?c:1,type:t},p?{extension:p}:{}),{success:t=>e(function(e){return e.tempFiles.map(e=>Object.assign(Object.assign({},Object(s.l)(e,["path"])),{url:e.path}))}(t)),fail:d}));}})}var c={sizeType:{type:Array,value:["original","compressed"]},capture:{type:Array,value:["album","camera"]},showmenu:{type:Boolean,value:!0}},m={capture:{type:Array,value:["album","camera"]},compressed:{type:Boolean,value:!0},maxDuration:{type:Number,value:60},camera:{type:String,value:"back"}},p={capture:{type:Array,value:["album","camera"]},mediaType:{type:Array,value:["image","video"]},maxDuration:{type:Number,value:60},camera:{type:String,value:"back"}};Object(i.a)({props:Object.assign(Object.assign(Object.assign(Object.assign({disabled:Boolean,multiple:Boolean,uploadText:String,useBeforeRead:Boolean,afterRead:null,beforeRead:null,previewSize:{type:null,value:80},name:{type:null,value:""},accept:{type:String,value:"image"},fileList:{type:Array,value:[],observer:"formatFileList"},maxSize:{type:Number,value:Number.MAX_VALUE},maxCount:{type:Number,value:100},deletable:{type:Boolean,value:!0},showUpload:{type:Boolean,value:!0},previewImage:{type:Boolean,value:!0},previewFullImage:{type:Boolean,value:!0},videoFit:{type:String,value:"contain"},imageFit:{type:String,value:"scaleToFill"},uploadIcon:{type:String,value:"photograph"}},c),m),p),{extension:null}),data:{lists:[],isInCount:!0},methods:{formatFileList(){var{fileList:e=[],maxCount:t}=this.data,a=e.map(e=>Object.assign(Object.assign({},e),{isImage:l(e),isVideo:n(e),deletable:!Object(r.a)(e.deletable)||e.deletable}));this.setData({lists:a,isInCount:a.length<t})},getDetail(e){return{name:this.data.name,index:null==e?this.data.fileList.length:e}},startUpload(){var{maxCount:e,multiple:t,lists:a,disabled:i}=this.data;i||o(Object.assign(Object.assign({},this.data),{maxCount:e-a.length})).then(e=>{this.onBeforeRead(t?e:e[0])}).catch(e=>{this.$emit("error",e)})},onBeforeRead(e){var{beforeRead:t,useBeforeRead:a}=this.data,i=!0;"function"==typeof t&&(i=t(e,this.getDetail())),a&&(i=new Promise((t,a)=>{this.$emit("before-read",Object.assign(Object.assign({file:e},this.getDetail()),{callback:e=>{e?t():a()}}))})),i&&(Object(r.h)(i)?i.then(t=>this.onAfterRead(t||e)):this.onAfterRead(e))},onAfterRead(e){var{maxSize:t,afterRead:a}=this.data;(Array.isArray(e)?e.some(e=>e.size>t):e.size>t)?this.$emit("oversize",Object.assign({file:e},this.getDetail())):("function"==typeof a&&a(e,this.getDetail()),this.$emit("after-read",Object.assign({file:e},this.getDetail())))},deleteItem(e){var{index:t}=e.currentTarget.dataset;this.$emit("delete",Object.assign(Object.assign({},this.getDetail(t)),{file:this.data.fileList[t]}))},onPreviewImage(e){if(this.data.previewFullImage){var{index:t}=e.currentTarget.dataset,{lists:a,showmenu:i}=this.data,s=a[t];wx.previewImage({urls:a.filter(e=>l(e)).map(e=>e.url),current:s.url,showmenu:i,fail(){wx.showToast({title:"预览图片失败",icon:"none"})}})}},onPreviewVideo(e){if(this.data.previewFullImage){var{index:t}=e.currentTarget.dataset,{lists:a}=this.data,i=[],s=a.reduce((e,a,s)=>n(a)?(i.push(Object.assign(Object.assign({},a),{type:"video"})),s<t&&e++,e):e,0);wx.previewMedia({sources:i,current:s,fail(){wx.showToast({title:"预览视频失败",icon:"none"})}})}},onPreviewFile(e){var{index:t}=e.currentTarget.dataset;wx.openDocument({filePath:this.data.lists[t].url,showMenu:!0})},onClickPreview(e){var{index:t}=e.currentTarget.dataset,a=this.data.lists[t];this.$emit("click-preview",Object.assign(Object.assign({},a),this.getDetail(t)))}}})}})); 
 			}); 	require("packages/guide/@vant/weapp/dist/uploader/index.js");
 		__wxRoute = 'packages/guide/@y/captain-weapp/dist/packages/rich-text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/@y/captain-weapp/dist/packages/rich-text/index.js';	define("packages/guide/@y/captain-weapp/dist/packages/rich-text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ydq0",{"+sPl":function(e,r){r.f={}.propertyIsEnumerable},"05HH":function(e,r){e.exports=!0},"1VQ0":function(e,r){r.f=Object.getOwnPropertySymbols},"2GSw":function(e,r){var t=0,a=Math.random();e.exports=function(e){return"Symbol(".concat(void 0===e?"":e,")_",(++t+a).toString(36))}},"2ZF1":function(e,r,t){var a=t("YCsW"),n=t("Ldgt");e.exports=function(e){return a(n(e))}},"5XpE":function(e,r,t){var a=t("MCfV"),n=t("dBdt"),o=t("jrUL"),i=Object.defineProperty;r.f=t("iz1E")?Object.defineProperty:function(e,r,t){if(a(e),r=o(r,!0),a(t),n)try{return i(e,r,t)}catch(e){}if("get"in t||"set"in t)throw TypeError("Accessors not supported!");return"value"in t&&(e[r]=t.value),e}},"5beo":function(e,r,t){var a=t("vI+r"),n=Math.max,o=Math.min;e.exports=function(e,r){return(e=a(e))<0?n(e+r,0):o(e,r)}},Bhxl:function(e,r,t){var a=t("FVBb"),n=t("abc7");e.exports=Object.keys||function(e){return a(e,n)}},FVBb:function(e,r,t){var a=t("acP9"),n=t("2ZF1"),o=t("YThL")(!1),i=t("la7o")("IE_PROTO");e.exports=function(e,r){var t,l=n(e),c=0,s=[];for(t in l)t!=i&&a(l,t)&&s.push(t);for(;r.length>c;)a(l,t=r[c++])&&(~o(s,t)||s.push(t));return s}},Ga3Z:function(e,r,t){var a=t("vI+r"),n=Math.min;e.exports=function(e){return e>0?n(a(e),9007199254740991):0}},Kz1y:function(e,r,t){r.__esModule=!0;var a,n=t("PSh9"),o=(a=n)&&a.__esModule?a:{default:a};r.default=o.default||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e}},"L/1k":function(e,r,t){t("Pwuf"),e.exports=t("bfNg").Object.assign},Ldgt:function(e,r){e.exports=function(e){if(null==e)throw TypeError("Can't call method on  "+e);return e}},MCfV:function(e,r,t){var a=t("hHy5");e.exports=function(e){if(!a(e))throw TypeError(e+" is not an object!");return e}},NDfL:function(e,r,t){var a=t("5XpE"),n=t("T6NC");e.exports=t("iz1E")?function(e,r,t){return a.f(e,r,n(1,t))}:function(e,r,t){return e[r]=t,e}},OxgE:function(e,r){var t={}.toString;e.exports=function(e){return t.call(e).slice(8,-1)}},PSh9:function(e,r,t){e.exports={default:t("L/1k"),__esModule:!0}},Pwuf:function(e,r,t){var a=t("VraJ");a(a.S+a.F,"Object",{assign:t("t8lU")})},T6NC:function(e,r){e.exports=function(e,r){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:r}}},Tb9d:function(e,r){var t=e.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")();"number"==typeof __g&&(__g=t)},VraJ:function(e,r,t){var a=t("Tb9d"),n=t("bfNg"),o=t("w92l"),i=t("NDfL"),l=t("acP9"),c=function(e,r,t){var s,p,u,g=e&c.F,f=e&c.G,d=e&c.S,h=e&c.P,m=e&c.B,v=e&c.W,b=f?n:n[r]||(n[r]={}),x=b.prototype,y=f?a:d?a[r]:(a[r]||{}).prototype;for(s in f&&(t=r),t)(p=!g&&y&&void 0!==y[s])&&l(b,s)||(u=p?y[s]:t[s],b[s]=f&&"function"!=typeof y[s]?t[s]:m&&p?o(u,a):v&&y[s]==u?function(e){var r=function(r,t,a){if(this instanceof e){switch(arguments.length){case 0:return new e;case 1:return new e(r);case 2:return new e(r,t);}return new e(r,t,a)}return e.apply(this,arguments)};return r.prototype=e.prototype,r}(u):h&&"function"==typeof u?o(Function.call,u):u,h&&((b.virtual||(b.virtual={}))[s]=u,e&c.R&&x&&!x[s]&&i(x,s,u)))};c.F=1,c.G=2,c.S=4,c.P=8,c.B=16,c.W=32,c.U=64,c.R=128,e.exports=c},XDW6:function(e,r,t){var a=t("hHy5"),n=t("Tb9d").document,o=a(n)&&a(n.createElement);e.exports=function(e){return o?n.createElement(e):{}}},YCsW:function(e,r,t){var a=t("OxgE");e.exports=Object("z").propertyIsEnumerable(0)?Object:function(e){return"String"==a(e)?e.split(""):Object(e)}},YThL:function(e,r,t){var a=t("2ZF1"),n=t("Ga3Z"),o=t("5beo");e.exports=function(e){return function(r,t,i){var l,c=a(r),s=n(c.length),p=o(i,s);if(e&&t!=t){for(;s>p;)if((l=c[p++])!=l)return!0}else for(;s>p;p++)if((e||p in c)&&c[p]===t)return e||p||0;return!e&&-1}}},Ydq0:function(e,r,t){t.r(r);var a=t("Kz1y"),n=t.n(a),o={p:"margin: 0 0 1em;",div:"margin: 0; padding: 0;",h1:"font-size: 2em; margin: .67em 0; font-weight: bolder;",h2:"font-size: 18px; line-height: 22px; font-weight: bolder;",h3:"font-size: 15px; line-height: 18px; font-weight: bolder;",h4:"font-size: 15px;",h5:"font-size: 15px;",i:"font-style: italic;",cite:"font-style: italic;",em:"font-style: italic;",var:"font-style: italic;",address:"font-style: italic;",pre:"font-family: monospace; white-space: pre;",tt:"font-family: monospace;",code:"font-family: monospace; display: inline; background:#f5f5f5;",kbd:"font-family: monospace;",samp:"font-family: monospace;",big:"font-size: 1.17em;",small:"font-size: .83em;",sub:"font-size: .83em; vertical-align: sub;",sup:"font-size: .83em; vertical-align: super;",s:"text-decoration: line-through; display: inline;",strike:"text-decoration: line-through;",del:"text-decoration: line-through; display: inline;",strong:"display: inilne;",a:"color: deepskyblue; word-break: break-all; overflow: auto;",video:"text-align: center; margin: 10px 0;",img:"overflow: hidden; vertical-align: bottom; max-width: 100% !important; height: auto;",blockquote:"margin: 0 0 18px; padding: 0 0 0 15px; font-family:Courier, Calibri,\"宋体\"; border-left: 5px solid #eee;",ul:"margin: 20rpx 10rpx;",ol:"margin: 20rpx 10rpx;",li:"align-items: baseline; margin: 10rpx 0;",u:"text-decoration: underline;",hide:"display: none;",tr:"display: table-row;",th:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all; background:#f0f0f0;",td:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all;",figure:"overflow: hidden;",table:"table-layout: fixed; border-collapse: collapse; width: auto !important; display: table;",tbody:"display: table-row-group;"},i={section:"div",header:"div",footer:"div",article:"div",nav:"div",figure:"div",figcaption:"div",detail:"div",hgroup:"div",summary:"div",aside:"div",inherit:"div"};var l={strDiscode:function(e){return e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=(e=e.replace(/&nbsp;/g," ")).replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,r){return new RegExp("^//").test(e)&&(e=r+":"+e),e}},c=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,s=/^<\/([-A-Za-z0-9_]+)[^>]*>/,p=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,u=v("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),g=v("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),f=v("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),d=v("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),h=v("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),m=v("wxxxcode-style,script,style,view,scroll-view,block");function v(e){for(var r={},t=e.split(","),a=0;a<t.length;a++)r[t[a]]=!0;return r}var b=function(e,r){var t,a,n,o=[],i=e;for(o.last=function(){return this[this.length-1]};e;){if(a=!0,o.last()&&m[o.last()])e=e.replace(new RegExp("([\\s\\S]*?)</"+o.last()+"[^>]*>"),function(e,t){return t=t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),r.chars&&r.chars(t),""}),b("",o.last());else if(0==e.indexOf("<!--")?(t=e.indexOf("-->"))>=0&&(r.comment&&r.comment(e.substring(4,t)),e=e.substring(t+3),a=!1):0==e.indexOf("</")?(n=e.match(s))&&(e=e.substring(n[0].length),n[0].replace(s,b),a=!1):0==e.indexOf("<")&&(n=e.match(c))&&(e=e.substring(n[0].length),n[0].replace(c,v),a=!1),a){t=e.indexOf("<");for(var l="";0===t;)l+="<",t=(e=e.substring(1)).indexOf("<");l+=t<0?e:e.substring(0,t),e=t<0?"":e.substring(t),r.chars&&r.chars(l)}if(e==i)throw"Parse Error: "+e;i=e}function v(e,t,a,n){if(t=t.toLowerCase(),g[t])for(;o.last()&&f[o.last()];)b("",o.last());if(d[t]&&o.last()==t&&b("",t),(n=u[t]||!!n)||o.push(t),r.start){var i=[];a.replace(p,function(e,r){var t=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:h[r]?r:"";i.push({name:r,value:t,escaped:t.replace(/(^|[^\\])"/g,"$1\\\"")})}),r.start&&r.start(t,i,n)}}function b(e,t){if(t){t=t.toLowerCase();for(a=o.length-1;a>=0&&o[a]!=t;a--);}else var a=0;if(a>=0){for(var n=o.length-1;n>=a;n--)r.end&&r.end(o[n]);o.length=a}}b()},x="",y="",w={},k=(O("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),O("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),j=O("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),S=O("a,abbr,b,blockquote,br,code,col,colgroup,dd,del,div,dl,dt,em,fieldset,h1,h2,h3,h4,h5,h6,hr,i,img,ins,label,legend,li,ol,p,q,span,strong,sub,sup,table,tbody,td,tfoot,th,thead,tr,ul"),z=O("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");O("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),O("wxxxcode-style,script,style,view,scroll-view,block");function O(e){for(var r={},t=e.split(","),a=0;a<t.length;a++)r[t[a]]=!0;return r}function P(e){var r=[];if(0==x.length||!w)return(i={node:"text"}).text=e,a=[i];e=e.replace(/\[([^\[\]]+)\]/g,":$1:");for(var t=new RegExp("[:]"),a=e.split(t),n=0;n<a.length;n++){var o=a[n],i={};w[o]?(i.node="element",i.tag="emoji",i.text=w[o],i.baseSrc=y):(i.node="text",i.text=o),r.push(i)}return r}var _=[],E=parseInt(1e5*Math.random(),10);function I(e,r){var t=Array.isArray(r)?r:[r||""];return t.push(e),t.join(" ")}function T(e){var r=i[e.tag]||e.tag;return n()({},e,{tag:r,nodes:(e.nodes||[]).map(T)})}Component({properties:{html:{type:String,value:"",observer:"htmlHandler"},canvasId:{type:String,value:"rich-text-"+E}},data:{nodes:[],showCanvas:!1},methods:{htmlHandler:function(e){var r=this,t=[],a=(function(e,r){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=l.strDiscode(e);var t=[],a={node:r,nodes:[],images:[],imageUrls:[]},n=0;return b(e,{start:function(e,o,i){S[e]||(e=k[e]?"div":"span");var c,s={tag:e,node:"element"};0===t.length?(s.index=n.toString(),n+=1):(void 0===(c=t[0]).nodes&&(c.nodes=[]),s.index=c.index+"."+c.nodes.length);if(k[e]?s.tagType="block":j[e]?s.tagType="inline":z[e]&&(s.tagType="closeSelf"),0!==o.length&&(s.attr=o.reduce(function(e,r){var t=r.name,a=r.value;return"class"==t&&(s.classStr=a),"style"==t&&(s.styleStr=a),e[t]?Array.isArray(e[t])?e[t].push(a):e[t]=[e[t],a]:e[t]=a,e},{})),"img"===s.tag){s.imgIndex=a.images.length;var p=s.attr.src||"";""==p[0]&&p.splice(0,1),p=l.urlToHttpUrl(p,"https"),s.attr.src=p,s.from=r,a.images.push(s),a.imageUrls.push(p)}if("font"===s.tag){var u=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],g={color:"color",face:"font-family",size:"font-size"};for(var f in s.attr.style||(s.attr.style=[]),s.styleStr||(s.styleStr=""),g)if(s.attr[f]){var d="size"===f?u[s.attr[f]-1]:s.attr[f];s.attr.style.push(g[f]),s.attr.style.push(d),s.styleStr+=g[f]+": "+d+";"}}("source"===s.tag&&(a.source=s.attr.src),i)?(void 0===(c=t[0]||a).nodes&&(c.nodes=[]),c.nodes.push(s)):t.unshift(s)},end:function(e){var r=t.shift();if(r.tag,"video"===r.tag&&a.source&&(r.attr.src=a.source,delete a.source),0===t.length)a.nodes.push(r);else{var n=t[0];void 0===n.nodes&&(n.nodes=[]),n.nodes.push(r)}},chars:function(e){var r={node:"text",text:e,textArray:P(e)};if(0===t.length)r.index=n.toString(),n+=1,a.nodes.push(r);else{var o=t[0];void 0===o.nodes&&(o.nodes=[]),r.index=o.index+"."+o.nodes.length,o.nodes.push(r)}},comment:function(e){}}),a}(e.replace(/<a class="video-link".*?\/a>/g,"").replace(/(<svg .*?\/svg>)/g,function(e){return"<svg src=\""+encodeURI(e)+"\"></svg>"}).replace(/<(canvas|audio|iframe) .*?\/\1>/g,""),this.data.canvasId).nodes||[]).map(T).map(function(e){return function e(r,t){var a=r.attr,i=void 0===a?{}:a,l=r.index;if("element"===r.node){if("svg"===r.tag){var c=function(e){var r="",t="";r=e.indexOf("http://www.w3.org")<0?e.replace(/<svg(.*?)>/,function(e,r){return"<svg xmlns=\"http://www.w3.org/2000/svg\" "+r+">"}):e.replace(/\s+.*?http:\/\/www\.w3\.org.*?\s+/," xmlns=\"http://www.w3.org/2000/svg\" ");r=r.replace(/<svg(.*?)\s+style=('|")(.*?)\2/g,function(e,r,a,n){return t=n,"<svg "+r+" "});var a="data:image/svg+xml;utf8,"+encodeURI(r),n={};r.replace(/<svg(.*?)\s+viewbox=('|")(.*?)\2/g,function(e,r,t,o){var i=o.split(" "),l=i[2],c=i[3];n={src:a,width:l,height:c}});var o=n.width&&"number"==typeof+n&&n.height&&"number"==typeof+n.height;return{src:o?"":a,svgItem:o?n:null,style:t}}(decodeURI(i.src)),s=c.src,p=c.style,u=c.svgItem;return Array.isArray(t)&&t.push(n()({},u,{index:l})),{type:"node",name:"img",attrs:n()({},i,{src:s,style:p})}}return{type:"node",name:r.tag,attrs:n()({},i,{class:I(r.tag,i.class),style:(g=r.tag,f=r.styleStr||"",(o[g]||"")+(f||""))}),children:(r.nodes||[]).map(function(r){return e(r,t)})}}if("text"===r.node)return{type:"text",text:r.text};var g,f;return{}}(e,t)});this.setData({nodes:a,showCanvas:!!t.length},function(){t.length&&r.drawSvgImages(t)})},drawSvgImages:function(e){var r=this;e.reduce(function(e,t){return e.then(r.svgDrawerPromise.bind(r,t))},Promise.resolve()).then(function(){r.setSvgImages(function(){r.setData({showCanvas:!1})})}).catch(function(e){})},svgDrawerPromise:function(e){var r=this,t=e.width,a=e.height,n=e.src;return new Promise(function(o,i){var l=wx.createCanvasContext(r.data.canvasId,r);l.drawImage(n,0,0,t,a),l.draw(!1,function(){wx.canvasToTempFilePath({x:0,y:0,width:t,height:a,canvasId:r.data.canvasId,success:function(r){_.push({src:r.tempFilePath,index:e.index}),o()},fail:i},r)})})},setSvgImages:function(e){var r=this.data.nodes;_.forEach(function(e){var t=e.index,a=e.src,n=t.split(".").reduce(function(e,r){return"object"==typeof e&&Array.isArray(e.children)?e.children[r]:e[r]},r);"object"==typeof n&&"object"==typeof n.attrs&&(n.attrs.src=a)}),this.setData({nodes:r},e)},canvasErrorCallback:function(e){}}})},Yt5W:function(e,r){e.exports=function(e){if("function"!=typeof e)throw TypeError(e+" is not a function!");return e}},abc7:function(e,r){e.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},acP9:function(e,r){var t={}.hasOwnProperty;e.exports=function(e,r){return t.call(e,r)}},bfNg:function(e,r){var t=e.exports={version:"2.6.12"};"number"==typeof __e&&(__e=t)},dBdt:function(e,r,t){e.exports=!t("iz1E")&&!t("ejfp")(function(){return 7!=Object.defineProperty(t("XDW6")("div"),"a",{get:function(){return 7}}).a})},eDLK:function(e,r,t){var a=t("bfNg"),n=t("Tb9d"),o=n["__core-js_shared__"]||(n["__core-js_shared__"]={});(e.exports=function(e,r){return o[e]||(o[e]=void 0!==r?r:{})})("versions",[]).push({version:a.version,mode:t("05HH")?"pure":"global",copyright:"© 2020 Denis Pushkarev (zloirock.ru)"})},ejfp:function(e,r){e.exports=function(e){try{return!!e()}catch(e){return!0}}},hHy5:function(e,r){e.exports=function(e){return"object"==typeof e?null!==e:"function"==typeof e}},iz1E:function(e,r,t){e.exports=!t("ejfp")(function(){return 7!=Object.defineProperty({},"a",{get:function(){return 7}}).a})},jrUL:function(e,r,t){var a=t("hHy5");e.exports=function(e,r){if(!a(e))return e;var t,n;if(r&&"function"==typeof(t=e.toString)&&!a(n=t.call(e)))return n;if("function"==typeof(t=e.valueOf)&&!a(n=t.call(e)))return n;if(!r&&"function"==typeof(t=e.toString)&&!a(n=t.call(e)))return n;throw TypeError("Can't convert object to primitive value")}},la7o:function(e,r,t){var a=t("eDLK")("keys"),n=t("2GSw");e.exports=function(e){return a[e]||(a[e]=n(e))}},t8lU:function(e,r,t){var a=t("iz1E"),n=t("Bhxl"),o=t("1VQ0"),i=t("+sPl"),l=t("zarh"),c=t("YCsW"),s=Object.assign;e.exports=!s||t("ejfp")(function(){var e={},r={},t=Symbol(),a="abcdefghijklmnopqrst";return e[t]=7,a.split("").forEach(function(e){r[e]=e}),7!=s({},e)[t]||Object.keys(s({},r)).join("")!=a})?function(e,r){for(var t=l(e),s=arguments.length,p=1,u=o.f,g=i.f;s>p;)for(var f,d=c(arguments[p++]),h=u?n(d).concat(u(d)):n(d),m=h.length,v=0;m>v;)f=h[v++],a&&!g.call(d,f)||(t[f]=d[f]);return t}:s},"vI+r":function(e,r){var t=Math.ceil,a=Math.floor;e.exports=function(e){return isNaN(e=+e)?0:(e>0?a:t)(e)}},w92l:function(e,r,t){var a=t("Yt5W");e.exports=function(e,r,t){if(a(e),void 0===r)return e;switch(t){case 1:return function(t){return e.call(r,t)};case 2:return function(t,a){return e.call(r,t,a)};case 3:return function(t,a,n){return e.call(r,t,a,n)};}return function(){return e.apply(r,arguments)}}},zarh:function(e,r,t){var a=t("Ldgt");e.exports=function(e){return Object(a(e))}}}); 
 			}); 	require("packages/guide/@y/captain-weapp/dist/packages/rich-text/index.js");
 		__wxRoute = 'packages/guide/components/showcase/video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/components/showcase/video/index.js';	define("packages/guide/components/showcase/video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("OIGh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{OIGh:function(t,e,a){a.r(e);var r=a("Fcif"),i=a("DXKY"),s=a("lZq6"),o=a("GXW/"),n=a("jA1y");Component({behaviors:[s.a,o.a],data:{paid:!1,src:"",poster:"",countUrl:""},attached(){var{componentData:t}=this.data;this.initVideo(t),this.initEvents()},methods:{initVideo(t){var e,{video:a={},sourceFrom:r=1,customUrl:i="",surfacePlot:s=1,surfacePlotImage:o=""}=t,{cover_url:d="",video_id:h=0}=a;1===r?(e={videoId:h,kdt_id:this.data.hqKdtId||this.data.kdtId},Object(n.c)({path:"/wscshop/video/playinfo.json",data:e})).then(t=>{if(t){var{video_url:e="",count_played_url:a=""}=t;this.triggerEvent("get-src",{id:h,src:e}),this.setData({src:e,countUrl:a,poster:2===s?o:d})}}):this.setData({src:i,poster:o})},initEvents(){i.a.on("pauseOtherVideo",t=>{this!==t&&this.selectComponent(".capVideo").pause()})},handlePlay(){var t;this.sendStartLogger(),i.a.trigger("pauseOtherVideo",this),!this.data.paid&&this.data.countUrl&&(this.data.paid=!0,t=this.data.countUrl||"",Object(n.c)({path:t}))},sendStartLogger(){this.startLogger||(this.startLogger=!0,this.ensureAppLogger("logger",{et:"click",ei:"play",en:"开始播放",params:Object(r.a)({banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},sendStopLogger(){this.hasSendStopLogger||(this.hasSendStopLogger=!0,this.ensureAppLogger("logger",{et:"custom",ei:"play_time",en:"播放时长",params:Object(r.a)({time:Math.ceil(this.currentTime),banner_id:this.getBannerId()},this.getComponentLoggerExtraParams())}))},handleUpdateTime(t){var{detail:{currentTime:e=0}}=t;this.currentTime=e}}})}})); 
 			}); 	require("packages/guide/components/showcase/video/index.js");
 		__wxRoute = 'packages/guide/promote/goods/components/base-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/components/base-info/index.js';	define("packages/guide/promote/goods/components/base-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("W6B5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{W6B5:function(e,t,r){r.r(t);var o=r("a1Mm"),a=r("rqVN");Object(a.b)({properties:{goodsInfoForCube:{type:Object,value:{}},goodDetail:{type:Object,value:{},observer(){this.data.goodDetail.pic&&this.setYZData({goodsImgUrl:Object(o.a)(this.data.goodDetail.pic,"!120x120.jpg")})}}},data:{goodsImgUrl:""},methods:{logCubeClick(){this.triggerEvent("handlePromoteBtnClickLog",{profitDesc:"无佣金推广"})},updateShareInfo(e){this.triggerEvent("updateShareInfo",e.detail)}}})}})); 
 			}); 	require("packages/guide/promote/goods/components/base-info/index.js");
 		__wxRoute = 'packages/guide/promote/goods/components/commission-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/components/commission-info/index.js';	define("packages/guide/promote/goods/components/commission-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Gy/t",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"Gy/t":function(e,t,o){o.r(t);var r=o("rqVN"),s=o("OQ/S");Object(r.b)({options:{styleIsolation:"apply-shared"},properties:{goodsInfoForCube:{type:Object,value:{}},goodDetail:{type:Object,value:{},observer(e,t){e.goodsAlias!==t.goodsAlias&&this.getComputedValue(e)}}},data:{profitStr:"",commissionDesc:""},methods:{getComputedValue(e){var{profit:t}=e;this.setYZData({profitStr:Object(s.a)(t),commissionDesc:Object(s.c)(e)})},logCubeClick(){this.triggerEvent("handlePromoteBtnClickLog",{profitDesc:"有佣金推广"})},updateShareInfo(e){this.triggerEvent("updateShareInfo",e.detail)}}})}})); 
 			}); 	require("packages/guide/promote/goods/components/commission-info/index.js");
 		__wxRoute = 'packages/guide/promote/goods/components/good-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/components/good-item/index.js';	define("packages/guide/promote/goods/components/good-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XkYG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{XkYG:function(e,o,r){r.r(o);var t=r("rqVN"),s=r("OQ/S");Object(t.b)({properties:{goodDetail:{type:Object,value:{},observer(e,o){e.goodsAlias!==o.goodsAlias&&this.formatGoodsInfoHandler(e)}}},data:{goodsInfoForCube:{}},methods:{formatGoodsInfoHandler(e){this.setYZData({goodsInfoForCube:Object(s.b)(e)})},updateShareInfo(e){this.triggerEvent("updateShareInfo",e.detail)},handlePromoteBtnClickLog(e){this.triggerEvent("handlePromoteBtnClickLog",e.detail)}}})}})); 
 			}); 	require("packages/guide/promote/goods/components/good-item/index.js");
 		__wxRoute = 'packages/guide/promote/goods/components/good-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/components/good-list/index.js';	define("packages/guide/promote/goods/components/good-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FlnO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FlnO:function(e,t,r){r.r(t);var a=r("Fcif"),i=r("rqVN");Object(i.b)({properties:{goodsList:{type:Array,value:[]},loading:{type:Boolean,value:!1},failed:{type:Boolean,value:!1},finished:{type:Boolean,value:!1}},methods:{handlePromoteBtnClickLog(e){var{index:t}=e.target.dataset;this.triggerEvent("handlePromoteBtnClickLog",Object(a.a)({},e.detail,{index:t}))},reLoad(){this.triggerEvent("reFetchList")},updateShareInfo(e){this.triggerEvent("updateShareInfo",e.detail)}}})}})); 
 			}); 	require("packages/guide/promote/goods/components/good-list/index.js");
 		__wxRoute = 'packages/guide/promote/goods/components/ump-tab/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/components/ump-tab/index.js';	define("packages/guide/promote/goods/components/ump-tab/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Hcdm",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Hcdm:function(e,r,t){t.r(r);var i=t("rqVN"),a=t("3Bd7");Object(i.b)({options:{styleIsolation:"apply-shared"},properties:{active:{type:Number,value:0}},data:{activityTypeTabs:a.a},methods:{handleTabClick(e){var{index:r}=e.detail,{active:t}=this.properties;r!==t&&this.triggerEvent("handleActivityTypeChange",r)}}})}})); 
 			}); 	require("packages/guide/promote/goods/components/ump-tab/index.js");
 		__wxRoute = 'packages/guide/task/moments/components/data-overview-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/moments/components/data-overview-card/index.js';	define("packages/guide/task/moments/components/data-overview-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7Uqt",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7Uqt":function(t,e,r){r.r(e);var a=r("Fcif"),n=r("rqVN"),s=r("jQ93"),i=r("tuFO"),o=r.n(i),c=r("w2Y9"),u=r.n(c),l=r("HtxD"),d=getApp();Object(n.b)({properties:{showList:{type:Array,value:[]},onlyShow:Boolean,showMaxNum:Number,taskNo:String,taskDefineNo:String,kdtId:String},data:{showAction:!1,isClamped:!0,contentClass:"",list:[]},observers:{showList(t){var e=Object(s.a)(t)||[];e=e.sort((t,e)=>t.order-e.order),"number"==typeof this.showMaxNum&&(e=e.slice(0,this.showMaxNum));var r=e.map(t=>{var{count:e}=t;if("string"==typeof e&&-1!==e.indexOf(".")){var r=e.split(".");return Object(a.a)({},t,{int:r[0],decimal:"."+r[1]})}return Object(a.a)({},t,{int:e,decimal:""})});this.setYZData({list:r})}},lifetimes:{ready(){}},methods:{handleActionClick(){var t=!this.data.isClamped;this.setYZData({contentClass:t?"":"clamp__content--expanded",isClamped:t})},toVisitHistoryList(t){var{index:e}=t.currentTarget.dataset,{subPath:r,type:a}=this.data.list[e]||{};if(!this.onlyShow){var n=o()("/guide/center/"+r,"h5",d.getKdtId()),s=u.a.add(n,{kdt_id:this.data.kdtId,taskNo:this.data.taskNo,taskDefineNo:this.data.taskDefineNo,type:a,link:n,taskType:l.h.MOMENTS,directEnter:1});wx.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(s)+"&title=任务效果"})}}}})},jQ93:function(t,e,r){var a=r("rmWm"),n=r.n(a).a,s=r("YIkY"),i=r.n(s).a;function o(t){return!0==(null!=(e=t)&&"object"==typeof e&&!1===Array.isArray(e))&&"[object Object]"===Object.prototype.toString.call(t);var e}var c=function(t){var e,r;return!1!==o(t)&&"function"==typeof(e=t.constructor)&&!1!==o(r=e.prototype)&&!1!==r.hasOwnProperty("isPrototypeOf")};e.a=function(t){var e,r=i(t);if("object"!==r&&"array"!==r)return n(t);for(var a=[],s=[{value:t,key:void 0,ctx:null}],o=function(){var t=s.shift(),{value:r,key:o,ctx:u}=t;a.forEach(t=>{if(t===r)throw new Error("Deep copy circular structure")});var{value:l,needCycle:d}=function(t){switch(i(t)){case"object":return c(t)?{value:new t.constructor,needCycle:!0}:{value:t,needCycle:!1};case"array":return{value:new t.constructor,needCycle:!0};default:return{value:n(t),needCycle:!1};}}(r);u?u[o]=l:e=l,d&&a.push(r),d&&Object.keys(r).forEach(t=>{s.push({value:r[t],key:t,ctx:l})})};s.length>0;)o();return e}}})); 
 			}); 	require("packages/guide/task/moments/components/data-overview-card/index.js");
 		__wxRoute = 'packages/guide/task/moments/components/material/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/moments/components/material/index.js';	define("packages/guide/task/moments/components/material/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5uLK",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5uLK":function(e,t,r){r.r(t);var a=r("rqVN"),s=r("ABbl");Object(a.b)({properties:{material:{type:Object,default:()=>{}}},data:{content:"",photoList:[],link:{},goods:{}},lifetimes:{ready(){}},observers:{material(e){void 0===e&&(e={});var{content:t="",photoUrlList:r=[],materialGoods:a={},link:o={}}=e,i=Object(s.a)(t).replace(/([a-zA-z]+:\/\/[^\s]*)/g,"<a class=\"a-link\" href=\"$1\">$1</a>");this.setYZData({content:i,link:o,goods:a,photoList:r.map(e=>e.photoUrl)})}},methods:{openImgPreview(e){var{index:t}=e.target.dataset||{},r=this.data.photoList[t]||{};wx.previewImage({current:r,urls:this.data.photoList})}}})}})); 
 			}); 	require("packages/guide/task/moments/components/material/index.js");
 		__wxRoute = 'packages/guide/task/moments/components/top-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/moments/components/top-card/index.js';	define("packages/guide/task/moments/components/top-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YCQS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FqUh:function(e,t,r){var a=r("Qvvf");e.exports=function(e){var t=a(e);return t.setHours(0,0,0,0),t}},IES6:function(e,t){e.exports=function(e){return e instanceof Date}},"LFR/":function(e,t){e.exports=function(e){var t=new Date(e.getTime()),r=t.getTimezoneOffset();return t.setSeconds(0,0),6e4*r+t.getTime()%6e4}},NODO:function(e,t,r){var a=r("FqUh");e.exports=function(e,t){var r=a(e),n=a(t),i=r.getTime()-6e4*r.getTimezoneOffset(),s=n.getTime()-6e4*n.getTimezoneOffset();return Math.round((i-s)/864e5)}},Qvvf:function(e,t,r){var a=r("LFR/"),n=r("IES6"),i=/[T ]/,s=/:/,u=/^(\d{2})$/,o=[/^([+-]\d{2})$/,/^([+-]\d{3})$/,/^([+-]\d{4})$/],l=/^(\d{4})/,d=[/^([+-]\d{4})/,/^([+-]\d{5})/,/^([+-]\d{6})/],f=/^-(\d{2})$/,c=/^-?(\d{3})$/,v=/^-?(\d{2})-?(\d{2})$/,D=/^-?W(\d{2})$/,g=/^-?W(\d{2})-?(\d{1})$/,m=/^(\d{2}([.,]\d*)?)$/,p=/^(\d{2}):?(\d{2}([.,]\d*)?)$/,h=/^(\d{2}):?(\d{2}):?(\d{2}([.,]\d*)?)$/,T=/([Z+-].*)$/,w=/^(Z)$/,x=/^([+-])(\d{2})$/,Y=/^([+-])(\d{2}):?(\d{2})$/;function I(e,t,r){t=t||0,r=r||0;var a=new Date(0);a.setUTCFullYear(e,0,4);var n=7*t+r+1-(a.getUTCDay()||7);return a.setUTCDate(a.getUTCDate()+n),a}e.exports=function(e,t){if(n(e))return new Date(e.getTime());if("string"!=typeof e)return new Date(e);var r=(t||{}).additionalDigits;r=null==r?2:Number(r);var $=function(e){var t,r={},a=e.split(i);s.test(a[0])?(r.date=null,t=a[0]):(r.date=a[0],t=a[1]);if(t){var n=T.exec(t);n?(r.time=t.replace(n[1],""),r.timezone=n[1]):r.time=t}return r}(e),M=function(e,t){var r,a=o[t],n=d[t];if(r=l.exec(e)||n.exec(e)){var i=r[1];return{year:parseInt(i,10),restDateString:e.slice(i.length)}}if(r=u.exec(e)||a.exec(e)){var s=r[1];return{year:100*parseInt(s,10),restDateString:e.slice(s.length)}}return{year:null}}($.date,r),F=M.year,S=function(e,t){if(null===t)return null;var r,a,n,i;if(0===e.length)return(a=new Date(0)).setUTCFullYear(t),a;if(r=f.exec(e))return a=new Date(0),n=parseInt(r[1],10)-1,a.setUTCFullYear(t,n),a;if(r=c.exec(e)){a=new Date(0);var s=parseInt(r[1],10);return a.setUTCFullYear(t,0,s),a}if(r=v.exec(e)){a=new Date(0),n=parseInt(r[1],10)-1;var u=parseInt(r[2],10);return a.setUTCFullYear(t,n,u),a}if(r=D.exec(e))return i=parseInt(r[1],10)-1,I(t,i);if(r=g.exec(e)){i=parseInt(r[1],10)-1;var o=parseInt(r[2],10)-1;return I(t,i,o)}return null}(M.restDateString,F);if(S){var O,y=S.getTime(),C=0;if($.time&&(C=function(e){var t,r,a;if(t=m.exec(e))return(r=parseFloat(t[1].replace(",",".")))%24*36e5;if(t=p.exec(e))return r=parseInt(t[1],10),a=parseFloat(t[2].replace(",",".")),r%24*36e5+6e4*a;if(t=h.exec(e)){r=parseInt(t[1],10),a=parseInt(t[2],10);var n=parseFloat(t[3].replace(",","."));return r%24*36e5+6e4*a+1e3*n}return null}($.time)),$.timezone)O=6e4*function(e){var t,r;if(t=w.exec(e))return 0;if(t=x.exec(e))return r=60*parseInt(t[2],10),"+"===t[1]?-r:r;if(t=Y.exec(e))return r=60*parseInt(t[2],10)+parseInt(t[3],10),"+"===t[1]?-r:r;return 0}($.timezone);else{var U=y+C,b=new Date(U);O=a(b);var Z=new Date(U);Z.setDate(b.getDate()+1);var q=a(Z)-a(b);q>0&&(O+=q)}return new Date(y+C+O)}return new Date(e)}},YCQS:function(e,t,r){r.r(t);var a=r("rqVN"),n=r("q29p"),i=r.n(n),s=r("NODO"),u=r.n(s);Object(a.b)({properties:{taskDetail:{type:Object,value:{}},overviewData:{type:Array,value:[]},taskDefineNo:String,taskNo:String,kdtId:String},data:{showMore:!1,deadLine:"",remainTime:"",beginTime:"",showMax:!1,showToggle:!1},lifetimes:{ready(){}},observers:{"showMore, overviewData":function(e,t){this.setYZData({showMax:e?t.length:6})},overviewData(e){this.setYZData({showToggle:e.length>this.data.showMax})},taskDetail(e){this.resolveDate(e)}},methods:{resolveDate(e){this.setYZData({deadLine:i()(e.deadLine,"YYYY-MM-DD HH:mm:ss"),beginTime:i()(e.beginTime,"YYYY-MM-DD HH:mm:ss")});var t=u()(e.deadLine,new Date);"DOING"===e.taskStatus&&t<=5&&t>=0?this.setYZData({remainTime:"剩"+t+"天"}):this.setYZData({remainTime:""})},toggleMoreData(){this.setYZData({showMore:!this.data.showMore})}}})}})); 
 			}); 	require("packages/guide/task/moments/components/top-card/index.js");
 		__wxRoute = 'packages/guide/task/process/components/confirm-upload/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/components/confirm-upload/index.js';	define("packages/guide/task/process/components/confirm-upload/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qFA9",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1Ch5":function(e,t,s){var a=s("qeyP");t.a=a.a},qFA9:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("u8kV"),o=s("Sd3C"),n=s("svh/"),r=s("1Ch5"),l=s("a1Mm"),c=s("hHpg"),d=s("HtxD"),u=s("OKMq"),f=s("wV5I");Object(i.b)({observers:{taskDetail(e){var{submitType:t,iconLinks:s}=e;wx.nextTick(()=>{this.setYZData({needUploadScreenshot:t===d.e.Need}),s&&s.length&&this.setYZData({fileList:[{status:"done",url:Object(l.a)(s[0]),isImage:!0}]})})}},mapData:Object(a.a)({},Object(n.h)(["taskDetail"])),properties:{step:{type:Number,value:1},finished:Boolean,disabled:Boolean,done:Boolean},data:{isExpand:!1,needUploadScreenshot:!0,fileList:[]},methods:{onAfterRead(e){var{file:t}=e.detail;this.setYZData({fileList:[{status:"uploading",message:"上传中..."}]}),this.uploadImage(t.url).then(e=>{var t=e.attachment_url;this.setYZData({fileList:[{status:"done",url:Object(l.a)(t),isImage:!0}]})}).catch(()=>{this.setYZData({fileList:[{status:"failed",message:"上传失败"}]})})},uploadImage(e){var t=this;return new Promise((s,i)=>{Object(r.a)({file:e,success:s,progress:function(e){var{progress:s}=void 0===e?{}:e;t.setYZData({progress:s})},fail:e=>{i(Object(a.a)({},e,{msg:e.msg||"上传图片失败"}))}})})},onUploadDelete(){this.setYZData({fileList:[]})},handleFileOversize(){wx.showToast({title:"图片大小不得超过10M",icon:"none"})},confirmSubmit(){var e=Object(o.b)(),{taskNo:t,taskDefineNo:s}=e.options,a={taskNo:t,taskDefineNo:s,visitType:d.c.WeChat};if(this.data.needUploadScreenshot){var i=this.data.fileList.filter(e=>"done"===e.status);if(0===i.length)return wx.showToast({title:"请上传朋友圈截图",icon:"none"});var n=i.map(e=>e.url);a.iconLinks=n}Object(u.d)(a).then(t=>{if(t){c.a.success({message:"反馈成功",duration:1e3,onClose:()=>{wx.navigateBack()}});var{taskDetail:s}=this.data,{taskDefineNo:a}=e.options;null!=s&&s.materialId&&Object(f.i)({materialId:s.materialId,taskDefineNo:a||void 0})}else wx.showToast({title:"反馈失败",icon:"none"})}).catch(e=>{wx.showToast({title:e||"发送朋友圈任务状态更新失败",icon:"none"})})}}})},qeyP:function(e,t,s){var a=s("jA1y"),i=s("+fxQ");function o(){}t.a=function(e){var t=e.file,s=e.success||o,n=e.fail||o,r=e.progress||o;!function(e){var t=e.success||o,s=e.fail||o;Object(a.c)({path:"/wscshop/token/upload-image.json",success:e=>{t(e.token)},fail:e=>{s(e)}})}({success(e){Object(i.b)("uploadUp").then(a=>{var i=wx.uploadFile({url:a,filePath:t,name:"file",formData:{token:e,"x:skip_save":1},success:e=>{try{e=JSON.parse(e.data)}catch(e){n({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+e.code?s(e.data):n({type:"yz:uploadFile",code:e.code,msg:e.msg})},fail:e=>{n({type:"wx:uploadFile",code:-99999,msg:e.errMsg})}});r!==o&&i.onProgressUpdate(r)})},fail(e){n(e)}})}}})); 
 			}); 	require("packages/guide/task/process/components/confirm-upload/index.js");
 		__wxRoute = 'packages/guide/task/process/components/moments-image-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/components/moments-image-list/index.js';	define("packages/guide/task/process/components/moments-image-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yv+B",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(e,t,a){var s=[],i={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},n=Object.assign({},i);var o=e=>(e=Object.assign(Object.assign({},n),e),new Promise((t,a)=>{var i,n=(("function"==typeof e.context?e.context():e.context)||(i=getCurrentPages())[i.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,n&&(n.setData(Object.assign({callback:(e,s)=>{"confirm"===e?t(s):a(s)}},e)),wx.nextTick(()=>{n.setData({show:!0})}),s.push(n))}));o.alert=e=>o(e),o.confirm=e=>o(Object.assign({showCancelButton:!0},e)),o.close=()=>{s.forEach(e=>{e.close()}),s=[]},o.stopLoading=()=>{s.forEach(e=>{e.stopLoading()})},o.currentOptions=n,o.defaultOptions=i,o.setDefaultOptions=e=>{n=Object.assign(Object.assign({},n),e),o.currentOptions=n},o.resetDefaultOptions=()=>{n=Object.assign({},i),o.currentOptions=n},o.resetDefaultOptions(),t.a=o},"yv+B":function(e,t,a){a.r(t);var s=a("Fcif"),i=a("NERQ"),n=a("hHpg"),o=a("u8kV"),r=a("svh/"),d=a("HtxD"),c=a("6WtF"),l=a("r9N6"),g=getApp();Object(o.b)({mapData:Object(s.a)({},Object(r.h)(["encodedImages","taskDetail"])),properties:{taskDefineNo:String,step:Number,rendered:Boolean,finished:Boolean,disabled:Boolean,done:Boolean},data:{isExpand:!1,saveLoading:!1,paintFailed:!1,count:0},observers:{taskDetail(){this.data.rendered||(this.data.done||this.data.finished||!this.data.encodedImages.length)&&this.initPaint()},encodedImages(){this.data.done||this.data.finished||this.saveImage()}},behaviors:[l.a],methods:{nextCheck(){this.data.paintFailed?(this.initPaint(),this.saveImage()):this.nextStep()},async initPaint(){try{await this.paintPosters(),this.setYZData({paintFailed:!1})}catch(e){this.setYZData({paintFailed:!0})}},showLoading(e){var t="图片保存中("+e+"/"+this.data.encodedImages.length+")";n.a.loading({message:t,forbidClick:!0,position:"top",loadingType:"spinner",duration:0})},nextStep(){var e=this.data.step+1,t=wx.getStorageSync(d.g)||{};wx.setStorageSync(d.g,Object(s.a)({},t,{[this.data.taskDefineNo]:e})),this.triggerEvent("next",e),c.a.trigger("expand-previous-steps")},switchNextStep(e,t){e===this.data.encodedImages.length&&(n.a.clear(),0===t?i.a.alert({message:"图片保存失败，请手动长按保存",confirmButtonText:"知道了"}):t<e?i.a.alert({message:"图片部分保存失败，请手动长按保存",confirmButtonText:"知道了"}):t===e&&Object(n.a)({type:"success",message:"图片保存已完成",position:"top",duration:1e3}))},saveImage(){var e=0,t=0;this.data.encodedImages&&this.data.encodedImages.length>0&&(this.showLoading(t),this.data.encodedImages.forEach(a=>{g.downloadFile({url:a,success:s=>{var{tempFilePath:i}=s;wx.saveImageToPhotosAlbum({filePath:i,success:()=>{e++,t++,this.showLoading(t),this.switchNextStep(e,t)},fail:()=>{e++,this.switchNextStep(e,t),g.logger&&g.logger.appError({name:"download fail",message:"download image "+a+" fail!",alert:"warn",detail:{imageList:this.data.encodedImages,currentImage:a}})}})},fail:()=>{e++,this.switchNextStep(e,t)}})}))},downloadAndSaveImage:e=>new Promise((t,a)=>{g.downloadFile({url:e,success:e=>{var{tempFilePath:s}=e;wx.saveImageToPhotosAlbum({filePath:s,success:t,fail:a})},fail:a})}),openImgPreview(e){var{index:t}=e.target.dataset||{},a=this.data.encodedImages[t]||{};wx.previewImage({current:a,urls:this.data.encodedImages})}}})}})); 
 			}); 	require("packages/guide/task/process/components/moments-image-list/index.js");
 		__wxRoute = 'packages/guide/task/process/components/process-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/components/process-block/index.js';	define("packages/guide/task/process/components/process-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aWpQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aWpQ:function(e,t,s){s.r(t);var a=s("rqVN"),o=s("HtxD"),n=s("6WtF");Object(a.b)({lifetimes:{attached(){n.a.on("expand-previous-steps",()=>{this.setYZData({expand:!1})},this)}},properties:{step:{type:Number,value:1},title:{type:String,value:""},taskDefineNo:String,type:String,finished:Boolean,disabled:Boolean,done:Boolean,showArrow:Boolean},data:{expand:!1,showTextLinkCopy:!1,showMomentsImageList:!1,momentsImageListRendered:!1,showSendMomentsTask:!1,showConfirmUpload:!1,stepDesc:""},observers:{done(e){this.setYZData({expand:!!e})},type(e){this.setYZData({showTextLinkCopy:e===o.b.TextLinkCopy,showMomentsImageList:e===o.b.MomentsImageList,showSendMomentsTask:e===o.b.SendMomentsTask,showConfirmUpload:e===o.b.ConfirmUpload})},step(e){this.setYZData({stepDesc:o.j[e]})}},methods:{changeExpand(){this.data.disabled||this.setYZData({expand:!this.data.expand})},handleNextStep(e){this.triggerEvent("nextstep",e.detail)},updateRenderFlag(e){this.setYZData({momentsImageListRendered:e.detail})}}})}})); 
 			}); 	require("packages/guide/task/process/components/process-block/index.js");
 		__wxRoute = 'packages/guide/task/process/components/send-moments-task/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/components/send-moments-task/index.js';	define("packages/guide/task/process/components/send-moments-task/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9KF/",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"9KF/":function(e,t,r){r.r(t);var s=r("Fcif"),a=r("rqVN"),i=r("6WtF"),n=r("HtxD");Object(a.b)({properties:{step:{type:Number,value:1},taskDefineNo:String,finished:Boolean,disabled:Boolean,done:Boolean},data:{isExpand:!1},methods:{nextCheck(){var e=this.data.step+1,t=wx.getStorageSync(n.g)||{};wx.setStorageSync(n.g,Object(s.a)({},t,{[this.data.taskDefineNo]:e})),this.triggerEvent("next",e),i.a.trigger("expand-previous-steps")}}})}})); 
 			}); 	require("packages/guide/task/process/components/send-moments-task/index.js");
 		__wxRoute = 'packages/guide/task/process/components/text-link-copy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/components/text-link-copy/index.js';	define("packages/guide/task/process/components/text-link-copy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("S9TE",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{S9TE:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("u8kV"),r=a("svh/"),n=a("HtxD"),o=a("r9N6");Object(s.b)({mapData:Object(i.a)({},Object(r.h)(["taskDetail","encodedImages"])),properties:{step:{type:Number,value:1},finished:Boolean,disabled:Boolean,taskDefineNo:String},data:{isExpand:!1,materialData:{content:"",link:{}}},behaviors:[o.a],observers:{taskDetail(t){wx.nextTick(()=>{var{content:e,link:a}=t;this.setYZData({materialData:{content:e||"",link:a}})})}},methods:{async nextCheck(){await this.setClipboardData(),setTimeout(async()=>{try{if(!this.data.finished){this.data.encodedImages.length||(await this.paintPosters());var t=this.data.step+1,e=wx.getStorageSync(n.g)||{};wx.setStorageSync(n.g,Object(i.a)({},e,{[this.data.taskDefineNo]:t})),this.triggerEvent("next",t)}}catch(t){}},1e3)},setClipboardData(){var{content:t="",link:e={}}=this.data.taskDetail,{linkUrl:a,linkTitle:i}=e,s=t;return a&&(s+=i+"\n"+a),new Promise((t,e)=>{wx.setClipboardData({data:s,success:t,fail:e})})}}})}})); 
 			}); 	require("packages/guide/task/process/components/text-link-copy/index.js");
 		__wxRoute = 'packages/guide/zone/components/clamp/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/components/clamp/index.js';	define("packages/guide/zone/components/clamp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5Rui",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5Rui":function(e,t,s){s.r(t);var i=s("rqVN");Object(i.b)({externalClasses:["custom-class","custom-action-class"],properties:{maxLine:{type:Number,value:4},needAction:{type:Boolean,value:!0},expandText:{type:String,value:"展开"},shrinkText:{type:String,value:"收起"},content:String},data:{showAction:!1,isClamped:!0,contentClass:""},observers:{content(){this.refNode&&this._checkIsClamped()}},lifetimes:{ready(){this.refNode=this.createSelectorQuery().select("#fake-content"),this._checkIsClamped()}},methods:{handleActionClick(){var e=!this.data.isClamped;this.setYZData({contentClass:e?"":"clamp__content--expanded",isClamped:e})},_checkIsClamped(){var{maxLine:e,needAction:t}=this.data;t&&this.refNode.fields({size:!0,computedStyle:["lineHeight","fontSize"]},t=>{var{height:s,lineHeight:i,fontSize:a}=t;a=this._toNumber(a),i="normal"===i?1.5*a:this._toNumber(i),this.setYZData({maxHeight:e*i,showAction:s>e*i})}).exec()},_toNumber(e){var t;try{t=e.match(/([\d.])+/g)[0]}catch(e){}return t}}})}})); 
 			}); 	require("packages/guide/zone/components/clamp/index.js");
 		__wxRoute = 'packages/guide/zone/components/feed-item/components/gallery/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/components/feed-item/components/gallery/index.js';	define("packages/guide/zone/components/feed-item/components/gallery/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XPAB",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XPAB:function(e,a,t){t.r(a);var i=t("rqVN"),r=t("a1Mm");Object(i.b)({externalClasses:["custom-gallery"],properties:{imgList:Array},data:{imageWidth:0,imageHeight:0,imgClass:"gallery__img",galleryImgList:[]},observers:{imgList(e){var a=e.length>1;this.setYZData({galleryClass:a?"gallery--multiple":"gallery--single",galleryTianClass:4===e.length?"gallery--tian":"",imgClass:a?"gallery__img":"gallery--single_img",galleryImgList:e.map(e=>Object(r.a)(e,"!300x300.jpg"))})}},methods:{handlePreviewImage(e){var{current:a}=e.target.dataset;this.triggerEvent("preview",a)},_handleLoad(e){if(1===this.data.imgList.length){var{width:a,height:t}=e.detail;this._setImageSize(a,t)}this.triggerEvent("load")},_setImageSize(e,a){var t=e/a,i=0,r=0;t>1?(i=200,r=200/t):(i=200*t,r=200),this.setYZData({imageWidth:i+"px",imageHeight:r+"px"})}}})}})); 
 			}); 	require("packages/guide/zone/components/feed-item/components/gallery/index.js");
 		__wxRoute = 'packages/guide/zone/components/feed-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/components/feed-item/index.js';	define("packages/guide/zone/components/feed-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5C6o",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5C6o":function(e,t,i){i.r(t);var r=i("rqVN"),o=getApp();Object(r.b)({externalClasses:["custom-class","item-custom-class","goods-title-class"],options:{multipleSlots:!0},properties:{itemIndex:Number,showLogo:Boolean,itemId:Number,logo:String,title:String,text:String,item:Object,imageList:Array,video:{type:Object,value:{}},linkMaterial:{type:Object},materialType:{type:Number},materialId:{type:Number},loggerType:{type:String}},data:{videoKdtId:0},attached(){var e=o.getKdtId(),t=o.getShopInfoSync();t.chainStoreInfo&&t.chainStoreInfo.rootKdtId&&(e=t.chainStoreInfo.rootKdtId),this.setData({videoKdtId:e})},methods:{handleGetSrc(e){this.triggerEvent("get-src",e.detail)},_handlePreview(e){this.triggerEvent("preview",{picIndex:e.detail,itemIndex:this.properties.itemIndex})},_handleImageLoad(){this.triggerEvent("image-load",{id:this.data.itemId})}}})}})); 
 			}); 	require("packages/guide/zone/components/feed-item/index.js");
 		__wxRoute = 'packages/guide/zone/components/linked-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/components/linked-goods/index.js';	define("packages/guide/zone/components/linked-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7mPj",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7mPj":function(e,a,r){r.r(a);var s=r("rqVN"),t=r("GFa9"),i=r("2wjL"),l=r("PWVQ"),o=r("lRMv");Object(s.b)({externalClasses:["custom-class","image-class","title-class","price-class"],properties:{useNavigator:{type:Boolean,value:!1},showImgMask:{type:Boolean,value:!1},imgMaskText:{type:String,value:"已下架"},goodsInfo:Object,materialId:{type:Number},loggerType:{type:String}},methods:{handleItemClick(){var{useNavigator:e,goodsInfo:a,materialId:r,loggerType:s}=this.data;if(e){var{url:c,formatGoodsWeappUrl:u}=a;c=c||u,r&&(c=i.a.add(c,{banner_id:Object(l.c)({materialId:r,spm:s})})),c=i.a.add(c,o.i),t.a.navigate({url:c})}else this.triggerEvent("click",a)}}})}})); 
 			}); 	require("packages/guide/zone/components/linked-goods/index.js");
 		__wxRoute = 'packages/guide/zone/components/linked-url/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/components/linked-url/index.js';	define("packages/guide/zone/components/linked-url/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hsGu",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{hsGu:function(e,a,t){t.r(a);var r=t("rqVN"),i=t("GFa9"),l=t("0zGs"),s=t("Sk1P"),n=t("dkzL"),p=getApp();Object(r.b)({properties:{linkMaterial:{type:Object},materialType:{type:Number},contentId:{type:Number},materialId:{type:Number}},methods:{_onViewDetail(){var e,{linkMaterial:a,materialType:t,contentId:r,materialId:d}=this.data,c=p.getKdtId();if(t){var{alias:m,noteType:u,rawLink:o}=a,b=Object(l.a)({alias:m,materialType:t,kdtId:c,noteType:u,rawLink:o});Object(s.a)(n.a.materialDetailClick,{material_id:d}),e=b.weappUrl}else Object(s.a)(n.a.materialDetailClick,{content_id:r}),e="/"+a.weappUrl;i.a.navigate({url:e})}}})}})); 
 			}); 	require("packages/guide/zone/components/linked-url/index.js");
 		__wxRoute = 'packages/guide/zone/material/components/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/material/components/list/index.js';	define("packages/guide/zone/material/components/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oMN4",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{oMN4:function(e,r,t){t.r(r);var i=t("rqVN");Object(i.b)({properties:{materialList:{type:Array,value:[]},loading:{type:Boolean,value:!1},finished:{type:Boolean,value:!1}},methods:{handleSave(e){var{index:r}=e.target.dataset;this.triggerEvent("handle-save",{index:r})},handleGetSrc(e){this.triggerEvent("get-src",e.detail)},handleTriggerHide(e){this.triggerEvent("preview",e.detail)}}})}})); 
 			}); 	require("packages/guide/zone/material/components/list/index.js");
 		__wxRoute = 'packages/guide/promote/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/promote/goods/index.js';	define("packages/guide/promote/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("r6No",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{r6No:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("qJXH"),o=a("aOlM"),d=a("2wjL"),r=a("Y28S"),l=a("hHpg"),c=a("3Bd7"),h=a("OQ/S"),n=a("YExq"),p=a("eJN4"),g=a("Yt9W"),T=a("bksJ"),v=getApp();Object(s.b)({data:{promoteGoodsTabs:[...c.e],activityTypeTabs:c.a,sortType:c.d.ASC,active:0,umpActive:0,showUmpTabs:!1,goodsList:[],allGoodsList:{},keywords:"",page:1,finished:!1,loading:!1,showCommission:!1,failed:!1,currentKdtId:v.getKdtId(),shareGoods:null,shareData:null,barCodeResult:"",isScanCode:!1},onShow(){Object(n.a)()},onLoad(t){this.initCurrentKdtId(t),this.initData(),this.initEvent()},initCurrentKdtId(t){this.setYZData({currentKdtId:t.kdt_id||t.kdtId||v.getKdtId()})},initData(){wx.showToast({title:"加载中...",icon:"loading"}),Object(p.a)().then(t=>{var{showCommission:e}=t;wx.hideToast();var a=[...c.e];e||(a=a.filter(t=>t.bizType!==c.f.COMMISSION_TYPE)),this.setYZData({showCommission:e,promoteGoodsTabs:a}),this.getList(!1)})},initEvent(){this.handleSearch=Object(o.a)(t=>{var e=t.detail;this.setYZData({page:1,finished:!1,keywords:e,goodsList:[],sortType:c.d.ASC,active:0,umpActive:0,showUmpTabs:!1}),this.getList(!1),Object(n.e)({keywords:e})},400)},getList(t){void 0===t&&(t=!0);var{keywords:e,finished:a,page:s,active:o,sortType:d,umpActive:r,promoteGoodsTabs:g,currentKdtId:T,isScanCode:v,barCodeResult:b,allGoodsList:y}=this.data,{goodsList:u}=this.data;if(!a||v){var{bizType:f}=g[o],C={keywords:e,page:s,pageSize:10,bizType:f,sourceFrom:c.g,kdt_id:T,searchBarCode:v};f===c.f.UMP_TYPE?C.activityType=c.a[r].activityType:f===c.f.PRICE_TYPE&&(C.sortType=d);var m=this.getGoodsListCacheKey(C);if(t&&Object(n.f)(Object(i.a)({},g[o],C,{activityTypeTabName:c.a[r].title})),v)C.page=1,C.keywords=b,C.bizType=c.f.SOLDNUM_TYPE,l.a.loading();else if(m&&1===C.page){var w=y[m];w&&w.length&&(Object(n.b)(),this.setYZData({goodsList:w}))}this.setYZData({loading:!0,failed:!1}),Object(p.b)(C).then(t=>{var{hasNext:e,list:a=[],page:i}=t;if(v){if(l.a.clear(),null==a||!a.length)return Object(l.a)("没有搜索到对应商品，请重新扫码"),void this.setYZData({isScanCode:!1,loading:!1});this.setYZData({active:0,keywords:b}),u=[]}(0===u.length||v)&&wx.pageScrollTo({scrollTop:0}),null==a||a.forEach(t=>{t.alias=t.goodsAlias,t.weappUrl=Object(h.d)(t)}),!v&&1===s&&null!=a&&a.length&&m&&(y[m]=a,this.setYZData({allGoodsList:y}));var o=u.concat(a);this.setYZData({goodsList:o,page:i+1,finished:!e,isScanCode:!1}),e&&(null==a||!a.length||o.length<10)?this.getList(!1):this.setYZData({loading:!1})}).catch(()=>{wx.showToast({title:"获取商品列表失败",icon:"none"}),this.setYZData({loading:!1,failed:!0,isScanCode:!1})})}},handleTabClick(t){var{index:e}=t.detail,{active:a,promoteGoodsTabs:i}=this.data,{sortType:s,umpActive:o}=this.data,d=i[a],r=i[e],l=i[e].bizType===c.f.UMP_TYPE;if(e===a){if(r.bizType!==c.f.PRICE_TYPE)return;s=s===c.d.ASC?c.d.DESC:c.d.ASC}else switch(d.bizType){case c.f.PRICE_TYPE:s=c.d.ASC;break;case c.f.UMP_TYPE:o=0;}wx.pageScrollTo({scrollTop:0,duration:0}),this.setYZData({active:e,page:1,loading:!0,failed:!1,finished:!1,goodsList:[],sortType:s,umpActive:o,showUmpTabs:l}),this.getList()},handleActivityTypeChange(t){wx.pageScrollTo({scrollTop:0,duration:0});var e=t.detail;this.setYZData({page:1,finished:!1,goodsList:[],umpActive:e}),this.getList()},onReachBottom(){var{finished:t,loading:e}=this.data;t||e||this.getList(!1)},handlePromoteBtnClickLog(t){var{index:e}=t.detail;this.setYZData({shareGoods:this.data.goodsList[e]});var{active:a,promoteGoodsTabs:s}=this.data,{sortType:o,umpActive:d}=this.data,{title:r,activityType:l}=c.a[d];Object(n.c)(Object(i.a)({},s[a],{sortType:o,activityType:l,activityTypeTabName:r},t.detail))},getGoodsListCacheKey(t){var{keywords:e,bizType:a,activityType:i,sortType:s}=t;if(e)return"";var o=a;return i&&(o+="-"+i),s&&(o+="-"+s),o},updateShareInfo(t){var{shareData:e}=t.detail;this.setYZData({shareData:e})},onShareAppMessage(){var{shareGoods:t,shareData:e,currentKdtId:a}=this.data;if(t&&e){var{seller:i}=e,{from_params:s}=Object(r.c)({sl:i,kdtId:a}),o="好友给你推荐了"+t.title;return g.b.processShareData({title:o,path:d.a.add(t.weappUrl,{from_params:s,kdt_id:a,sl:i}),imageUrl:t.pic})}},reFetchList(){var{loading:t}=this.data;t||this.getList(!1)},scanBarCode(){wx.scanCode({scanType:[T.b.BarCode],success:t=>{var{result:e}=t;this.validateBarCode(e)},fail:function(t){void 0===t&&(t={});var{errMsg:e}=t;e!==T.a.Cancel&&l.a.fail("扫描条形码失败，请重试")}}),Object(n.d)({kdtId:this.data.currentKdtId})},validateBarCode(t){if(!/^[\w!@#$%^&*()_+:"|?`[\]'\\./-]{1,32}$/.test(t))return Object(l.a)("条码格式错误，请重新扫码");this.setYZData({barCodeResult:t,isScanCode:!0}),this.getList()}})}})); 
 			}); 	require("packages/guide/promote/goods/index.js");
 		__wxRoute = 'packages/guide/zone/material/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/zone/material/index.js';	define("packages/guide/zone/material/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("khXb",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"3mrM":function(e,t,a){t.a=class{constructor(e){this.timeCache={},this.logFn=e}startRecord(e){void 0===e&&(e="default"),this.timeCache[e]||(this.timeCache[e]={}),this.timeCache[e].startTime=Date.now()}endRecordAndReportLog(e,t){this.endRecord(e),this.reportLog(e,t)}endRecord(e){void 0===e&&(e="default"),this.timeCache[e]&&this.timeCache[e].startTime?this.timeCache[e].timeDifference=Date.now()-this.timeCache[e].startTime:this.timeCache[e]={}}reportLog(e,t){void 0===e&&(e="default"),this.timeCache[e]||(this.timeCache[e]={}),this.logFn(this.timeCache[e].timeDifference||0,t),this.reset(e)}reset(e){this.timeCache[e]={}}}},NERQ:function(e,t,a){var i=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},r=Object.assign({},s);var o=e=>(e=Object.assign(Object.assign({},r),e),new Promise((t,a)=>{var s,r=(("function"==typeof e.context?e.context():e.context)||(s=getCurrentPages())[s.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,r&&(r.setData(Object.assign({callback:(e,i)=>{"confirm"===e?t(i):a(i)}},e)),wx.nextTick(()=>{r.setData({show:!0})}),i.push(r))}));o.alert=e=>o(e),o.confirm=e=>o(Object.assign({showCancelButton:!0},e)),o.close=()=>{i.forEach(e=>{e.close()}),i=[]},o.stopLoading=()=>{i.forEach(e=>{e.stopLoading()})},o.currentOptions=r,o.defaultOptions=s,o.setDefaultOptions=e=>{r=Object.assign(Object.assign({},r),e),o.currentOptions=r},o.resetDefaultOptions=()=>{r=Object.assign({},s),o.currentOptions=r},o.resetDefaultOptions(),t.a=o},khXb:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("qJXH"),r=a("aOlM"),o=a("zMoS"),n=a("hHpg"),l=a("2wjL"),h=a("OPDa"),d=a("NERQ"),c=a("wV5I"),g=a("CyvA"),m=a("PWVQ"),u=a("Sk1P"),v=a("0zGs"),f=a("WOkX"),p=a("dkzL"),b=a("de+K"),w=a("Gc2M"),O=getApp();Object(s.b)({_triggerHide:!1,data:{showSaveTip:!1,keyword:"",page:1,loadingBaseInfo:!0,finished:!1,loadingMaterialList:!1,videoSrcs:[],materialList:[],active:0,canOperate:!1,materialTabs:g.b,sl:"",cachedMeterialList:{},currentMaterial:null,timeoutArr:[],guideInfo:{avatar:"",nickname:""}},onShareAppMessage(){var{bannerImage:e}=this.data;return{title:"最新最全的图文引流素材",imageUrl:e,path:"/packages/guide/zone/material/index?kdtId="+O.getKdtId()}},onShow(){Object(u.a)(p.a.enterPage,{spm:h.a.getSpm()})},onLoad(e){var{materialId:t}=e;this.setYZData({materialId:t}),this.initEvent(),this.initPageData()},onUnload(){this.resetSt()},initEvent(){this.handleChange=Object(r.a)(e=>{var t=e.detail;this.setYZData({page:1,finished:!1,keyword:t,materialList:[]}),this.getList()},300)},initPageData(){var{sl:e=""}=this.__query__,{sls:t=""}=this.__query__;e=e||t,this.checkGuidePermission(e).then(e=>{e&&(this.getGuideInfo(),this.fetchList())})},getGuideInfo(){var e=this;return Object(c.e)().then(function(t){void 0===t&&(t={}),e.setYZData({guideInfo:t})}).catch(()=>{wx.showToast({title:"获取导购员信息失败，请刷新页面重试",icon:"none"})})},checkGuidePermission(e){return n.a.loading("加载中..."),Object(c.a)({sl:e}).then(e=>{n.a.clear();var{accountType:t,sl:a}=e,i=Object(m.a)(t);return this.setYZData({loadingBaseInfo:!1,canOperate:i,sl:a}),i}).catch(e=>(this.setYZData({loadingBaseInfo:!1}),n.a.fail(e.msg||"网络错误"),!1))},async getMaterialById(){var{materialId:e,materialList:t,sl:a}=this.data;return e?Object(c.h)({id:e}).then(e=>{e.id?(e=Object(w.c)(e,{sl:a}),this.setYZData({materialList:t.concat([e])})):this.setYZData({materialId:""})}).catch(()=>{this.setYZData({materialId:""})}):Promise.resolve()},fetchList(){this.getMaterialById().then(()=>{this.getList()})},handleGetSrc(e){this.data.videoSrcs.push(e.detail)},handleTriggerHide(e){this._triggerHide=!0,this.previewImg(e.detail)},showLoading(e){var{message:t="加载中"}=e;return n.a.loading({message:t,forbidClick:!0,loadingType:"spinner",duration:0})},previewImg(e){var{picIndex:t,itemIndex:a}=e,i=this.data.materialList[a];this.setYZData({currentMaterial:i}),this.getPosterImgs(i).then(e=>{this.resetSt(),wx.previewImage({current:e[t],urls:e})})},getList(){var{keyword:e,materialList:t,finished:a,page:i,active:s,materialId:r,cachedMeterialList:o,sl:n}=this.data,{materialTypes:l,key:h}=g.b[s],{itemId:d}=this.__query__,m={keyword:e,page:i,materialTypes:l,itemId:d,pageSize:5,roleType:g.e};a||(1===i&&o[h]&&(Object(u.a)(p.a.hitMaterialListCache),this.setYZData({materialList:o[h]})),this.setYZData({loadingMaterialList:!0}),Object(c.c)(m).then(a=>{var s,{list:l}=a,{hasNext:d}=a;(d||this.setYZData({finished:!0}),r)&&(l=null==(s=l)?void 0:s.filter(e=>+e.id!=+r));l=l.map(e=>Object(w.c)(e,{sl:n})),!e&&1===i&&l&&l.length&&(o[h]=l,this.setYZData({cachedMeterialList:o})),g.b[this.data.active].key===h&&this.setYZData({materialList:t.concat(l),page:i+1,loadingMaterialList:!1})}).catch(()=>{this.setYZData({loadingMaterialList:!0}),wx.showToast({title:"网络错误",icon:"none"})}))},handleClose(){this.resetSt(),this.setYZData({showSaveTip:!1})},doCopy:e=>e?wx.setClipboardData({data:e}):Promise.resolve(),async setClipboardData(e){var{id:t,formatText:a="",materialShortCode:i,shareText:s,hasGotShareText:r}=e;if(r)return this.doCopy(s);var n="",{sl:h}=this.data,d=Object(w.e)(e),c="",g=O.getKdtId();if(Object(o.a)(e,"item.goodsInfo")){var u={banner_id:Object(m.c)({materialId:t,spm:"salesMtrl"}),sub_kdt_id:g};n=l.a.add(e.item.goodsInfo.itemUrl,u),n=Object(w.a)(n,i),h&&(n=Object(f.a)({url:n,sl:h}))}if(d){var{alias:p,noteType:b,rawLink:T}=d,{url:I}=Object(v.a)({alias:p,materialType:e.materialType,kdtId:g,noteType:b,rawLink:T});c=Object(w.a)(I,i),h&&(c=Object(f.a)({url:c,sl:h}))}var D=n||c;this.handleUrlToShort(D).then(t=>{var{res:i}=t,s=i||D,r=""+a+(a&&s?"\n":"")+s;return e.hasGotShareText=!0,e.shareText=r,this.doCopy(r)})},handleUrlToShort:e=>e?Object(c.f)({url:e}).catch(()=>({res:e})):Promise.resolve({res:""}),checkShowTip(e,t,a){e===a&&(this.setYZData({downloading:!1}),n.a.clear(),t===a?this.setYZData({showSaveTip:!0}):t<a&&(d.a.alert({message:(0===t?"":"部分")+"图片保存失败，请点击「去分享」重新下载",confirmButtonText:"知道了"}),w.f.logImgDownloadFail()))},saveImage(e,t){var a,i=e.length||0,s=0,r=0;this.setYZData({downloading:!0}),setTimeout(()=>{this.data.downloading&&(a=this.showLoading({message:"保存中"+r+"/"+i}))},this.getSTime(t)),e.forEach(t=>O.downloadFile({url:t,success:o=>{var{tempFilePath:n}=o;wx.saveImageToPhotosAlbum({filePath:n,success:()=>{s++,r++,this.checkShowTip(s,r,i),this.saveImgTimeLog(s,i),a&&a.setData({message:"保存中"+r+"/"+i})},fail:()=>{s++,this.saveImgTimeLog(s,i),this.checkShowTip(s,r,i),O.logger&&O.logger.appError({name:"download fail",message:"download image "+t+" fail!",alert:"warn",detail:{imageList:e,currentImage:t}})}})},fail:()=>{s++,this.saveImgTimeLog(s,i),this.checkShowTip(s,r,i)}}))},saveImgTimeLog(e,t){e===t&&this.processShareDataLog()},getSTime(e){var{shareText:t}=e;return t?2500:1e3},saveVideo(e,t){this.setYZData({downloading:!0}),setTimeout(()=>{this.data.downloading&&this.showLoading({message:"视频保存中"})},this.getSTime(t)),O.downloadFile({url:e,success:e=>{var{tempFilePath:t}=e;wx.saveVideoToPhotosAlbum({filePath:t,success:()=>{this.processShareDataLog(),n.a.clear(),this.setYZData({downloading:!1,showSaveTip:!0})},fail:()=>{this.setYZData({downloading:!1}),n.a.clear(),Object(n.a)({message:"保存视频到系统相册失败",duration:3e3})}})},fail:e=>{this.setYZData({downloading:!1}),n.a.clear();var t=Object(o.a)(e,"errMsg","下载视频失败");"downloadFile:fail exceed max file size"===t&&(t="不支持下载超过50MB的视频"),"downloadFile:fail createDownloadTask:fail url not in domain list"===t&&(t="该视频暂不支持下载"),"downloadFile:fail url not in domain list"===t&&(t="该视频暂不支持下载"),Object(n.a)({message:t,duration:4e3})}})},startPoll(e,t){var a,i=new Date().getTime(),s=()=>{clearTimeout(a),a=null},{id:r,posterImgs:o}=e,{redisKey:n}=o[t];return Object(w.b)(e,t,{loading:!0}),new Promise((o,l)=>{var h=()=>{var{currentMaterial:d}=this.data;if((null==d?void 0:d.id)===r){a=setTimeout(()=>{if(new Date().getTime()-i>=6e4)return Object(w.b)(e,t,{loading:!1,redisKey:""}),w.f.logGetPosterResultTimeout({material:e,index:t,redisKey:n}),l("查询海报结果超时");Object(c.d)({redisKey:n}).then(a=>{s();var{img:r}=a||{};if(r)return Object(w.b)(e,t,{img:r}),w.f.logGetPosterResultTime(new Date().getTime()-i,n),o();h()}).catch(a=>{s(),h(),w.f.logGetPosterResultFail({material:e,index:t,redisKey:n,err:a})})},500);var g=this.data.timeoutArr||[];g[t]=a,this.setYZData({timeoutArr:g})}};h()})},getSinglePoster(e,t){var{sl:a}=this.data,{posterImgs:s}=e,{img:r,redisKey:o,originImg:n}=s[t]||{};if(r)return w.f.logGetSinglePosterHitCache({material:e,index:t}),Promise.resolve();if(o)return w.f.logGetSinglePosterNeedPoll({material:e,index:t}),this.startPoll(e,t);Object(w.b)(e,t,{loading:!0});var l=Object(w.d)(e,{sl:a,guideInfo:{avatar:this.data.guideInfo.avatar,name:this.data.guideInfo.nickname}});return Object(c.b)(Object(i.a)({},l,{backgroundImg:n})).then(a=>{var{img:i,redisKey:s}=a||{},r=i?{img:i}:{loading:!0,redisKey:s};if(Object(w.b)(e,t,r),s)return this.startPoll(e,t)}).catch(a=>{throw w.f.logGetPosterAsyncFail({material:e,index:t,err:a}),Object(w.b)(e,t,{loading:!1}),a})},checkImgsForShow(e){var{posterImgs:t}=e,a=t.filter(e=>{var{img:t}=e;return!!t}),i=a.length<t.length,s={needDraw:i};return i||(s.imgs=a.map(e=>{var{img:t}=e;return t})),s},getPosterImgs(e){var{needDraw:t,imgs:a}=this.checkImgsForShow(e);if(!t)return Promise.resolve(a);this.showLoading({message:"素材绘制中"});var{posterImgs:i}=e;return Promise.all(i.map((t,a)=>this.getSinglePoster(e,a))).then(()=>{n.a.clear();var{posterImgs:t}=e;return t.map(e=>e.img)}).catch(t=>{throw this.resetSt(),n.a.clear(),n.a.fail("素材绘制失败"),w.f.logGetAllPosterAsyncFail({material:e,err:t}),t})},resetSt(){var{timeoutArr:e}=this.data;(e||[]).forEach(e=>{e&&clearTimeout(e)}),this.setYZData({currentMaterial:null,timeoutArr:[]})},handleSave(e){var{index:t}=e.detail,a=this.data.materialList[t];this.setYZData({currentMaterial:a});var{id:i,formatImageList:s,materialType:r}=a;Object(c.i)({materialId:i}),Object(u.a)(p.a.shareClick),b.a.startRecord(p.b.PROCESS_SHARE_DATA),r===g.c.PICTURE?this.getPosterImgs(a).then(e=>{this.resetSt(),this.setClipboardData(a).then(()=>{e.length>0&&this.saveImage(e,a)})}):[g.c.ARTICLE,g.c.NOTE].indexOf(r)>-1?this.setClipboardData(a).then(()=>{s.length>0&&this.saveImage(s,a)}):r===g.c.VIDEO&&this.setClipboardData(a).then(()=>{var{videoData:e}=a,{video_id:t}=e.video,i=this.data.videoSrcs.find(e=>e.id===t);i&&this.saveVideo(i.src,a)})},onReachBottom(){this.getList()},handleTabChange(e){var{index:t}=e.detail;this.setYZData({active:t,page:1,finished:!1,materialList:[]}),this.getList()},processShareDataLog(){b.a.endRecordAndReportLog(p.b.PROCESS_SHARE_DATA,{logData:p.a.processShareData})}})}})); 
 			}); 	require("packages/guide/zone/material/index.js");
 		__wxRoute = 'packages/guide/task/moments/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/moments/index.js';	define("packages/guide/task/moments/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8ROI",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1Ch5":function(e,a,t){var s=t("qeyP");a.a=s.a},"8ROI":function(e,a,t){t.r(a);var s=t("Fcif"),i=t("+I+c"),o=t("qJXH"),n=t("hHpg"),r=t("w2Y9"),d=t.n(r),l=t("tuFO"),h=t.n(l),g=t("1Ch5"),c=t("OKMq"),k=t("D+pN"),p=t("HtxD"),u=t("wV5I"),m=["taskNo","deadLine","newCustomerCount","renewalCustomerCount"],f=["taskMomentsDTO"],D=getApp();Object(o.b)({_triggerHide:!1,$running:!1,data:{showSaveTip:!1,deadLine:"",kdtId:"",taskNo:"",taskDefineNo:"",overviewData:[],taskDetail:{},weChatSent:!1,wxWorkSent:!1,showWeChatSendBtn:!1,showWxWorkSendBtn:!1,disableSendBtn:!1,showQWTipDialog:!1,needUploadScreenshot:!1,showPopover:!1},onShareAppMessage(){},onShow(){this.getQueryGuideMomentsContentJson(),this.initPopoverDisplayFlag(),D.logger&&D.logger.log({et:"display",ei:"enterpage",en:"浏览页面",si:D.getKdtId(),params:{materialId:"str"}})},onLoad(e){void 0===e&&(e={});var{taskNo:a,taskDefineNo:t,kdt_id:s}=e;""!==a?(this.setYZData({kdtId:s,taskNo:a,taskDefineNo:t}),this.init()):n.a.error("状态异常")},init(){n.a.loading("加载中..."),this.getQueryGuideMomentsTaskOverviewJson()},getQueryGuideMomentsTaskOverviewJson(){Object(c.c)({taskDefineNo:this.data.taskDefineNo,taskNo:this.data.taskNo}).then(e=>{var{taskNo:a,deadLine:t,newCustomerCount:s,renewalCustomerCount:o}=e,n=Object(i.a)(e,m);s>0&&(n.newCustomerCount=s),o>0&&(n.renewalCustomerCount=o);var r=Object(k.a)(n).filter(e=>+e.count>0);this.setYZData({deadLine:t,taskNo:a,overviewData:r})})},getQueryGuideMomentsContentJson(){n.a.loading({duration:0,forbidClick:!0}),Object(c.b)({taskNo:this.data.taskNo,taskDefineNo:this.data.taskDefineNo}).then(e=>{var{taskMomentsDTO:a={}}=e,t=Object(i.a)(e,f);this.setYZData({taskDetail:Object(s.a)({},t,a),needUploadScreenshot:t.submitType===p.e.Need,weChatSent:!!t.isPersonalMomentSend,wxWorkSent:!!t.isFirmMomentSend}),this.resolveTaskDetail(this.data.taskDetail),this.data.taskDetail.urge&&this.updateUrgeState()}).finally(()=>{n.a.clear()})},updateUrgeState(){Object(c.e)({taskNo:this.taskNo,taskDefineNo:this.taskDefineNo})},finishSendWeChatTask(e){var{taskDetail:a,taskDefineNo:t}=this.data;null!=a&&a.materialId&&Object(u.i)({materialId:a.materialId,taskDefineNo:t||void 0}),Object(c.d)({taskNo:this.data.taskNo,taskDefineNo:this.data.taskDefineNo,visitType:e}).then(()=>{D.logger&&D.logger.log({et:"click",ei:"task_finish_success",en:"朋友圈任务完成成功",si:D.getKdtId(),params:{taskNo:this.taskNo,taskDefineNo:this.taskDefineNo,visitType:e}})}).catch(e=>{Object(n.a)(e||"发送朋友圈任务状态更新失败")})},resolveTaskDetail(e){var{deadLine:a,sendToWx:t,sendToQw:s}=e||{};this.setYZData({showWeChatSendBtn:!!t,showWxWorkSendBtn:!!s,disableSendBtn:new Date>a})},setClipboardData(){var{content:e="",link:a={}}=this.data.taskDetail,{linkUrl:t,linkTitle:s}=a,i=e;t&&(i+=s+"\n"+t),wx.setClipboardData({data:i})},saveImage(e){e.forEach(a=>{D.downloadFile({url:a,success:t=>{var{tempFilePath:s}=t;wx.saveImageToPhotosAlbum({filePath:s,success:()=>{this.setYZData({showSaveTip:!0}),this.finishSendWeChatTask(p.c.WeChat)},fail:()=>{D.logger&&D.logger.appError({name:"download fail",message:"download image "+a+" fail!",alert:"warn",detail:{imageList:e,currentImage:a}})}})}})})},getQueryString(e){if(!e||-1===e.indexOf("?"))return"";var a=D.getKdtId(),t=e.split("?")[1];return t=d.a.remove(t,"kdt_id"),"?"+(t=d.a.add(t,{kdt_id:a}))},getGoodsAlias(){var{materialGoods:e={}}=this.data.taskDetail,{goodsUrl:a,alias:t}=e;return t||(a?a.split("?")[0].split("/").pop():"")},getFeatureAlias(){var{featureMaterial:e={}}=this.data.taskDetail;return e.alias},handleImgCode(e){void 0===e&&(e=[]);var{materialGoods:a={},imageWithWaterList:t=[]}=this.data.taskDetail,{goodsName:s}=a,{shop_name:i}=D.getShopInfoSync(),o=D.getKdtId();if(t.length)return t;var n=e.map(e=>{var a,t,{codeUrl:n,codeType:r,photoUrl:l,photoName:g}=e,k="",u="",m=p.f.H5,f={};switch(Number(r)){case p.a.SHOP_WEAPP_CODE:m=p.f.WEAPP,u=i,k="pages/common/blank-page/index",f={kdtId:o,page:"/pages/home/dashboard/index",guestKdtId:o,from_params:d.a.get("from_params",n),is_share:d.a.get("is_share",n)};break;case p.a.SHOP_CODE:u=i,k=h()("wscshop/showcase/homepage"+this.getQueryString(n),"h5",o);break;case p.a.GOODS_WEAPP_CODE:m=p.f.WEAPP,u=s,k="pages/common/blank-page/index",f={kdtId:o,page:"pages/goods/detail/index",guestKdtId:o,from_params:d.a.get("from_params",n),is_share:d.a.get("is_share",n),alias:this.getGoodsAlias()};break;case p.a.GOODS_CODE:u=s,k=n;break;case p.a.FEATURE_CODE:u=g,k=n;break;case p.a.FEATURE_WEAPP_CODE:m=p.f.WEAPP,u=g,k="pages/common/blank-page/index",f={kdtId:o,page:"pages/home/feature/index",guestKdtId:o,alias:this.getFeatureAlias(),from_params:d.a.get("from_params",n),is_share:d.a.get("is_share",n)};break;default:return l;}var D=(null==(a=u)?void 0:a.length)>15?u.substr(0,15)+"...":u;return Object(c.a)({kdtId:o,type:"material",backgroundImg:l,title:D,url:k,page:null==(t=k.split("?"))?void 0:t[0],scene:JSON.stringify(f),platform:m})});return Promise.all(n)},handleClose(){this.setYZData({showSaveTip:!1})},async sendWeChat(){var{taskNo:e,taskDefineNo:a,taskDetail:t}=this.data;if(!this.data.weChatSent){var i=wx.getStorageSync(p.d)||{};wx.setStorageSync(p.d,Object(s.a)({},i,{[a]:!0}))}var{photoUrlList:o=[],content:n,link:r}=t,d=!(!o||!o.length),l="string"==typeof n&&""!==n.trim()||r&&r.linkTitle&&r.linkUrl,h=d&&l?p.i.FORTH:p.i.THIRD,g=+this.data.weChatSent,c=p.i.FIRST;if(this.data.weChatSent)c=h;else if(this.data.showPopover){c=(wx.getStorageSync(p.g)||{})[a]||p.i.FIRST}wx.navigateTo({url:"/packages/guide/task/process/index?taskNo="+e+"&taskDefineNo="+a+"&done="+g+"&step="+c})},sendWxWork(){this.setYZData({showQWTipDialog:!0})},closeQWTipDialog(){this.setYZData({showQWTipDialog:!1})},handleFileOversize(){wx.showToast({title:"图片大小不得超过10M",icon:"none"})},onAfterRead(e){var{file:a}=e.detail;wx.showLoading({title:"上传中..."}),this.uploadImage(a.url).then(e=>{var a=e.attachment_url,{taskNo:t,taskDefineNo:s}=this.data,i={taskNo:t,taskDefineNo:s,iconLinks:[a],visitType:p.c.WeChat};Object(c.d)(i).then(()=>{wx.hideLoading(),wx.showToast({title:"反馈成功",icon:"none"})}).catch(e=>{wx.hideLoading(),wx.showToast({title:e.msg,icon:"none"})})}).catch(e=>{wx.hideLoading(),wx.showToast({title:e.msg,icon:"none"})})},uploadImage(e){var a=this;return new Promise((t,i)=>{Object(g.a)({file:e,success:t,progress:function(e){var{progress:t}=void 0===e?{}:e;a.setYZData({progress:t})},fail:e=>{i(Object(s.a)({},e,{msg:e.msg||"上传图片失败"}))}})})},initPopoverDisplayFlag(){var e=wx.getStorageSync(p.d)||{},{taskDefineNo:a}=this.data;e[a]&&this.setYZData({showPopover:!0})},reUpload(){var e=h()("/guide/center/moments-task-uploaded","h5",this.data.kdtId),a=d.a.add(e,{taskNo:this.data.taskNo,taskDefineNo:this.data.taskDefineNo,kdt_id:this.data.kdtId,directEnter:1}),t=encodeURIComponent(a);wx.navigateTo({url:p.l+"?src="+t+"&title=发朋友圈任务"})}})},qeyP:function(e,a,t){var s=t("jA1y"),i=t("+fxQ");function o(){}a.a=function(e){var a=e.file,t=e.success||o,n=e.fail||o,r=e.progress||o;!function(e){var a=e.success||o,t=e.fail||o;Object(s.c)({path:"/wscshop/token/upload-image.json",success:e=>{a(e.token)},fail:e=>{t(e)}})}({success(e){Object(i.b)("uploadUp").then(s=>{var i=wx.uploadFile({url:s,filePath:a,name:"file",formData:{token:e,"x:skip_save":1},success:e=>{try{e=JSON.parse(e.data)}catch(e){n({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+e.code?t(e.data):n({type:"yz:uploadFile",code:e.code,msg:e.msg})},fail:e=>{n({type:"wx:uploadFile",code:-99999,msg:e.errMsg})}});r!==o&&i.onProgressUpdate(r)})},fail(e){n(e)}})}}})); 
 			}); 	require("packages/guide/task/moments/index.js");
 		__wxRoute = 'packages/guide/task/process/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/guide/task/process/index.js';	define("packages/guide/task/process/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FF5L",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FF5L:function(e,t,s){s.r(t);var a=s("Fcif"),o=s("qJXH"),i=s("svh/"),n=s("2nv8"),r=s("hHpg"),p=s("HtxD"),d=getApp();Object(o.a)({store:()=>n.a,mapData:Object(a.a)({},Object(i.h)(["encodedImages","taskDetail"])),data:{taskNo:"",taskDefineNo:"",done:0,nowStep:1,processBlockConfig:[]},onShow(){d.logger&&d.logger.log({et:"display",ei:"enterpage",en:"浏览页面",si:d.getKdtId(),params:{materialId:"str"}})},onLoad(e){void 0===e&&(e={});var{taskNo:t,taskDefineNo:s,done:o,step:i}=e;if(""!==t){this.setYZData({taskNo:t,taskDefineNo:s,nowStep:i||1,done:!!+o});var n=wx.getStorageSync(p.g)||{};wx.setStorageSync(p.g,Object(a.a)({},n,{[s]:i})),this.$dispatch("MOMENTS_TASK/QUERY_GUIDE_MOMENTS_CONTENT",{taskNo:t,taskDefineNo:s}).then(()=>{var e=this.genProcessBlockConfig();this.setYZData({processBlockConfig:e})})}else r.a.error("状态异常")},genProcessBlockConfig(){var{photoUrlList:e,content:t,link:s}=this.data.taskDetail,o=!(!e||!e.length),i="string"==typeof t&&""!==t.trim()||s&&s.linkTitle&&s.linkUrl,n=this.data.taskDetail.submitType===p.e.Need?"上传个人微信朋友圈截图":"提交反馈",r=[{title:"前往个人微信朋友圈发送内容",type:p.b.SendMomentsTask,step:p.i.THIRD},{title:n,type:p.b.ConfirmUpload,step:p.i.FORTH}];return i&&r.push({title:"复制文案/链接",type:p.b.TextLinkCopy,step:p.i.FIRST}),o&&r.push({title:"保存图片到相册",type:p.b.MomentsImageList,step:p.i.SECOND}),r.sort((e,t)=>e.step-t.step).map((e,t)=>Object(a.a)({},e,{step:t+1,finished:this.data.nowStep>t+1,disabled:this.data.nowStep<t+1,done:this.data.done,showArrow:!((this.data.done||this.data.nowStep>t+1)&&e.type===p.b.SendMomentsTask)}))},handleNextStep(e){this.setYZData({nowStep:e.detail},()=>{this.setYZData({processBlockConfig:this.genProcessBlockConfig()})})}})}})); 
 			}); 	require("packages/guide/task/process/index.js");
 	