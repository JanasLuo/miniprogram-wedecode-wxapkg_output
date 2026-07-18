/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx11=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx11:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
function gz$gwx11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_1
__WXML_GLOBAL__.ops_cached.$gwx11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_1
}
function gz$gwx11_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_2)return __WXML_GLOBAL__.ops_cached.$gwx11_2
__WXML_GLOBAL__.ops_cached.$gwx11_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-category-double11'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curComponents']])
Z([3,'unique'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'search']])
Z([3,'cap-search-view'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'classification']])
Z([3,'onContactBack'])
Z([3,'onNavigate'])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'double_eleven']])
Z(z[9])
Z(z[10])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx11_2);return __WXML_GLOBAL__.ops_cached.$gwx11_2
}
function gz$gwx11_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_3)return __WXML_GLOBAL__.ops_cached.$gwx11_3
__WXML_GLOBAL__.ops_cached.$gwx11_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'input-number'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'isMinusShow']]])
Z([[7],[3,'isValueShow']])
Z([[7],[3,'isAddShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_3);return __WXML_GLOBAL__.ops_cached.$gwx11_3
}
function gz$gwx11_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_4)return __WXML_GLOBAL__.ops_cached.$gwx11_4
__WXML_GLOBAL__.ops_cached.$gwx11_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomcart iphonex-class'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'allChoosedPrice']],[1,0]],[[2,'<='],[[7],[3,'allChoosedPrice']],[[7],[3,'startFee']]]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'allChoosedPrice']],[1,0]],[[2,'<'],[[7],[3,'allChoosedPrice']],[[7],[3,'startFee']]]])
Z([1,true])
Z([3,'goToPay'])
Z([3,'click_buy_now'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_4);return __WXML_GLOBAL__.ops_cached.$gwx11_4
}
function gz$gwx11_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_5)return __WXML_GLOBAL__.ops_cached.$gwx11_5
__WXML_GLOBAL__.ops_cached.$gwx11_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'takeoutCartData']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'num']])
Z([[8],'goods',[[7],[3,'item']]])
Z([3,'cart-row'])
Z(z[4])
Z([a,[3,'cartrow '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'goods']],[3,'skuName']],[3,'length']],[1,0]],[1,'cartrow_has-sku'],[1,'']]])
Z([[6],[[7],[3,'goods']],[3,'skuName']])
Z([3,'handleGoodsNumChange'])
Z([3,'cart-input'])
Z([[6],[[7],[3,'goods']],[3,'alias']])
Z([[6],[[7],[3,'goods']],[3,'skuId']])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'goods']],[3,'activity']],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']]],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']],[[6],[[7],[3,'goods']],[3,'stockNum']]])
Z([3,'0'])
Z([[6],[[7],[3,'goods']],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_5);return __WXML_GLOBAL__.ops_cached.$gwx11_5
}
function gz$gwx11_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_6)return __WXML_GLOBAL__.ops_cached.$gwx11_6
__WXML_GLOBAL__.ops_cached.$gwx11_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'show']])
Z([3,'goods-detail__info'])
Z([[6],[[7],[3,'goodsInfo']],[3,'sellPoint']])
Z([[6],[[7],[3,'goodsInfo']],[3,'activity']])
Z([3,'goods-detail__info--ump'])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'discountType']])
Z([3,'goods-detail__info--ump-tag'])
Z([1,true])
Z([3,'danger'])
Z(z[8])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'oldPrice']])
Z([3,'onChange'])
Z([3,'onOverlimit'])
Z([3,'goods-detail__info--opt-input'])
Z([[2,'==='],[[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'soldStatus']],[1,2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']],[1,0]])
Z(z[23])
Z([[2,'?:'],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'stockNum']],[1,99999]]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[1,0],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']]])
Z([[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_6);return __WXML_GLOBAL__.ops_cached.$gwx11_6
}
function gz$gwx11_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_7)return __WXML_GLOBAL__.ops_cached.$gwx11_7
__WXML_GLOBAL__.ops_cached.$gwx11_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-default'])
Z([3,'handleDefaultThemeScroll'])
Z([3,'handleDefaultThemeScrollToLower'])
Z([3,'handleDefaultThemeScrollToUpper'])
Z([3,'600'])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z([a,[3,'height: '],[[6],[[7],[3,'systemInfo']],[3,'windowHeight']],[3,'px']])
Z([[10],[[7],[3,'banner']]])
Z([3,'banner'])
Z([3,'onTabChange'])
Z(z[6])
Z([[6],[[7],[3,'tags']],[3,'list']])
Z([3,''])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[2,'&&'],[[6],[[7],[3,'goods']],[[6],[[7],[3,'tags']],[3,'selectedId']]],[[6],[[6],[[7],[3,'goods']],[[6],[[7],[3,'tags']],[3,'selectedId']]],[3,'loading']]])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx11_7);return __WXML_GLOBAL__.ops_cached.$gwx11_7
}
function gz$gwx11_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_8)return __WXML_GLOBAL__.ops_cached.$gwx11_8
__WXML_GLOBAL__.ops_cached.$gwx11_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'homepageGray']])
Z([a,[3,'page-is-tab-page youzan-'],[[7],[3,'appType']],[3,' '],[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']],[3,' '],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'ribecaCustom']],[1,'page-is-tab-page']],[3,' page-has-floating-nav']])
Z([[2,'==='],[[7],[3,'type']],[1,'takeAway']])
Z([[2,'==='],[[7],[3,'type']],[1,'ribecaCustom']])
Z([1,true])
Z([[7],[3,'pageBgColor']])
Z(z[4])
Z(z[4])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'type']],[1,'takeAway']],[[2,'!'],[[7],[3,'isFeaturePage']]]])
Z([[7],[3,'pageTitle']])
Z([3,'handleSalesmanSetShare'])
Z([1,false])
Z([3,'feature_page'])
Z([a,[[2,'&&'],[[7],[3,'pageWindowLock']],[1,'page-locked']],[3,' feature-'],[[7],[3,'type']],z[1][3],[[2,'?:'],[[7],[3,'isFeaturePage']],[1,'page-is-feature'],[1,'']]])
Z([[2,'!'],[[7],[3,'fetching']]])
Z([a,[3,'theme-'],z[13][3]])
Z([[2,'==='],[[7],[3,'type']],[1,'category-double11']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'alias',[[7],[3,'alias']]],[[8],'themeClass',[[7],[3,'themeClass']]]],[[8],'CURRENT_GLOBAL_SHOP',[[7],[3,'CURRENT_GLOBAL_SHOP']]]],[[8],'isMultiStore',[[7],[3,'isMultiStore']]]],[[8],'type',[[7],[3,'type']]]],[[8],'richTextList',[[7],[3,'richTextList']]]],[[8],'banner',[[7],[3,'banner']]]],[[8],'tags',[[7],[3,'tags']]]],[[8],'goods',[[7],[3,'goods']]]],[[8],'systemInfo',[[7],[3,'systemInfo']]]],[[8],'scrollIntoView',[[7],[3,'scrollIntoView']]]],[[8],'scrollTop',[[7],[3,'scrollTop']]]],[[8],'fixedGoodsTag',[[7],[3,'fixedGoodsTag']]]],[[8],'theme',[[6],[[7],[3,'theme']],[[7],[3,'type']]]]],[[8],'extra',[[6],[[7],[3,'theme']],[3,'extra']]]],[[8],'allTheme',[[7],[3,'theme']]]],[[8],'asyncShowcaseComponents',[[7],[3,'asyncShowcaseComponents']]]],[[8],'curComponents',[[7],[3,'curComponents']]]],[[8],'showFloatingNav',[[7],[3,'showFloatingNav']]]])
Z([3,'theme-category-double11'])
Z([[2,'==='],[[7],[3,'type']],[1,'takeAway']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'alias',[[7],[3,'alias']]],[[8],'themeClass',[[7],[3,'themeClass']]]],[[8],'isMultiStore',[[7],[3,'isMultiStore']]]],[[8],'CURRENT_GLOBAL_SHOP',[[7],[3,'CURRENT_GLOBAL_SHOP']]]],[[8],'banner',[[7],[3,'banner']]]],[[8],'coupons',[[7],[3,'coupons']]]],[[8],'tagList',[[7],[3,'tagList']]]],[[8],'goodsIdsMap',[[7],[3,'goodsIdsMap']]]],[[8],'goodsInfo',[[7],[3,'goodsInfo']]]],[[8],'startfee',[[7],[3,'startfee']]]],[[8],'isFetching',[[7],[3,'isFetching']]]],[[8],'goodsMap',[[7],[3,'goodsMap']]]],[[8],'activeTag',[[7],[3,'activeTag']]]],[[8],'isTouchGoodsList',[[7],[3,'isTouchGoodsList']]]],[[8],'isUpScroll',[[7],[3,'isUpScroll']]]],[[8],'cartGoods',[[7],[3,'cartGoods']]]],[[8],'allChoosedNum',[[7],[3,'allChoosedNum']]]],[[8],'allChoosedPrice',[[7],[3,'allChoosedPrice']]]],[[8],'showGoodsPreview',[[7],[3,'showGoodsPreview']]]],[[8],'showCart',[[7],[3,'showCart']]]],[[8],'currentActiveGoods',[[7],[3,'currentActiveGoods']]]],[[8],'currentActiveSku',[[7],[3,'currentActiveSku']]]],[[8],'showTakeAwaySku',[[7],[3,'showTakeAwaySku']]]],[[8],'choosedGoods',[[7],[3,'choosedGoods']]]],[[8],'showUmpDialog',[[7],[3,'showUmpDialog']]]])
Z([3,'theme-new-takeAway'])
Z(z[4])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'alias',[[7],[3,'alias']]],[[8],'themeClass',[[7],[3,'themeClass']]]],[[8],'CURRENT_GLOBAL_SHOP',[[7],[3,'CURRENT_GLOBAL_SHOP']]]],[[8],'isMultiStore',[[7],[3,'isMultiStore']]]],[[8],'type',[[7],[3,'type']]]],[[8],'richTextList',[[7],[3,'richTextList']]]],[[8],'banner',[[7],[3,'banner']]]],[[8],'tags',[[7],[3,'tags']]]],[[8],'goods',[[7],[3,'goods']]]],[[8],'systemInfo',[[7],[3,'systemInfo']]]],[[8],'scrollIntoView',[[7],[3,'scrollIntoView']]]],[[8],'scrollTop',[[7],[3,'scrollTop']]]],[[8],'fixedGoodsTag',[[7],[3,'fixedGoodsTag']]]],[[8],'theme',[[6],[[7],[3,'theme']],[[7],[3,'type']]]]],[[8],'extra',[[6],[[7],[3,'theme']],[3,'extra']]]],[[8],'allTheme',[[7],[3,'theme']]]],[[8],'asyncShowcaseComponents',[[7],[3,'asyncShowcaseComponents']]]])
Z([a,z[15][1],z[13][3]])
Z([[7],[3,'showFloatingNav']])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([[7],[3,'showShopPopManager']])
Z([[7],[3,'source']])
Z([[2,'==='],[[7],[3,'appType']],[1,'wsc']])
Z(z[30])
Z([[7],[3,'showTabbar']])
Z([[9],[[8],'wscpage',[[7],[3,'wscpage']]],[[8],'youzanAppHideTabbar',[[7],[3,'youzanAppHideTabbar']]]])
Z([3,'wsc-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_8);return __WXML_GLOBAL__.ops_cached.$gwx11_8
}
function gz$gwx11_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_9)return __WXML_GLOBAL__.ops_cached.$gwx11_9
__WXML_GLOBAL__.ops_cached.$gwx11_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'onTake'])
Z([3,'takeaway-coupon__btn'])
Z([3,'get_coupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_9);return __WXML_GLOBAL__.ops_cached.$gwx11_9
}
function gz$gwx11_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_10)return __WXML_GLOBAL__.ops_cached.$gwx11_10
__WXML_GLOBAL__.ops_cached.$gwx11_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'takeaway-dialog__content'])
Z([[7],[3,'notice']])
Z([[7],[3,'promotionStr']])
Z([3,'takeaway-dialog__content--activity-tag'])
Z([1,true])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_10);return __WXML_GLOBAL__.ops_cached.$gwx11_10
}
function gz$gwx11_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_11)return __WXML_GLOBAL__.ops_cached.$gwx11_11
__WXML_GLOBAL__.ops_cached.$gwx11_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'goods-item goods-item-'],[[7],[3,'goodsId']]])
Z([[7],[3,'loading']])
Z([3,'goods-skeleton'])
Z([1,true])
Z([3,'goods-item__detail'])
Z([[6],[[7],[3,'goods']],[3,'activity']])
Z([3,'goods-item__detail--tags'])
Z([[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'discountType']])
Z([3,'goods-item__detail--tags-tag'])
Z(z[4])
Z([3,'danger'])
Z(z[4])
Z(z[9])
Z(z[4])
Z(z[11])
Z([[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']])
Z(z[9])
Z(z[4])
Z(z[11])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'surplusInfo']]])
Z([[6],[[6],[[7],[3,'goods']],[3,'sku']],[3,'oldPrice']])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'procedureList']]])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'processInfo']]])
Z([3,'onChange'])
Z([3,'onOverlimit'])
Z([3,'goods-item__opt--input'])
Z([[2,'==='],[[6],[[6],[[7],[3,'goods']],[3,'sku']],[3,'soldStatus']],[1,2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'num']],[1,0]])
Z(z[28])
Z([[2,'?:'],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']],[[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'noneSku']],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'stockNum']],[1,99999]]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'noneSku']],[1,0],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'num']]])
Z([[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goods']],[3,'alias']]],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_11);return __WXML_GLOBAL__.ops_cached.$gwx11_11
}
function gz$gwx11_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_12)return __WXML_GLOBAL__.ops_cached.$gwx11_12
__WXML_GLOBAL__.ops_cached.$gwx11_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'takeout-header '],[[7],[3,'shopStyle']]])
Z([3,'takeout-header__detail--info'])
Z([[7],[3,'showSwitchOfflineShop']])
Z([[2,'||'],[[7],[3,'noticeContent']],[[7],[3,'promotionStr']]])
Z([3,'takeout-header__detail--info-wrap'])
Z([[7],[3,'noticeContent']])
Z([1,true])
Z([3,'showAcitvityDialogHandler'])
Z([3,'takeout-header__detail--info-activity van-ellipsis'])
Z([3,'takeout-header__detail--info-activity__tag'])
Z(z[6])
Z([3,'danger'])
Z([3,'showActivityDialogHandler'])
Z([3,'takeout-header__detail--info-cell'])
Z([3,'takeout-header__detail--info-cell__arrow'])
Z([3,'arrow'])
Z([[2,'||'],[[7],[3,'showHomepageUrl']],[[7],[3,'showRecordUrl']]])
Z([3,'takeout-header__links'])
Z([[2,'&&'],[[7],[3,'showHomepageUrl']],[[7],[3,'showRecordUrl']]])
Z(z[6])
Z([3,'handleSingleLinkClick'])
Z([3,'takeout-header__links--cell'])
Z([3,'takeout-header__links--cell-arrow'])
Z(z[15])
Z([3,'navigateToSearchHandler'])
Z([3,'takeout-header__search'])
Z([3,'search'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_12);return __WXML_GLOBAL__.ops_cached.$gwx11_12
}
function gz$gwx11_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_13)return __WXML_GLOBAL__.ops_cached.$gwx11_13
__WXML_GLOBAL__.ops_cached.$gwx11_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-new-takeAway'])
Z([3,'themeTakeAwayToSearchPageHandler'])
Z([3,'themeTakeAwayDialogShowHandler'])
Z([3,'takeAway-header'])
Z([[2,'||'],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'image']],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'logo']]])
Z([[6],[[7],[3,'banner']],[3,'notice']])
Z([[6],[[7],[3,'banner']],[3,'preference']])
Z([[6],[[7],[3,'banner']],[3,'shopStyle']])
Z([[6],[[7],[3,'banner']],[3,'showHomepageUrl']])
Z([[6],[[7],[3,'banner']],[3,'showRecordUrl']])
Z([[2,'&&'],[[7],[3,'isMultiStore']],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'multiStoreSwitch']]])
Z([[2,'||'],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'name']],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'shop_name']]])
Z([3,'theme-new-takeAway--body'])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z([[6],[[7],[3,'tag']],[3,'alias']])
Z([3,'takeAwayThemeSidebarTapHandler'])
Z([[4],[[5],[[5],[1,'takeAway-body__sidebar--block']],[[2,'?:'],[[6],[[7],[3,'tag']],[3,'active']],[1,'active'],[1,'']]]])
Z(z[15])
Z([[6],[[7],[3,'tag']],[3,'choosedNum']])
Z([[2,'==='],[[6],[[7],[3,'tag']],[3,'id']],[1,'discount']])
Z([3,'takeAway-body__goods'])
Z([1,false])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z([[6],[[7],[3,'coupon']],[3,'id']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'coupon']],[3,'total_qty']],[1,0]],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'status']],[1,1]]])
Z([3,'takeAwayThemeTakeCouponHandler'])
Z([[7],[3,'coupon']])
Z([3,'takeAwayThemeScrollHandler'])
Z([3,'takeAwayThemeTouchStartHandler'])
Z([3,'takeAway-body__goods--scroll'])
Z([[2,'?:'],[[7],[3,'isTouchGoodsList']],[1,''],[[6],[[7],[3,'activeTag']],[3,'alias']]])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'takeAway-body__goods--scroll-container'])
Z([[6],[[6],[[7],[3,'goodsIdsMap']],[[6],[[7],[3,'tag']],[3,'id']]],[3,'length']])
Z([3,'id'])
Z([[6],[[7],[3,'goodsIdsMap']],[[6],[[7],[3,'tag']],[3,'id']]])
Z([[7],[3,'id']])
Z([3,'takeAwayThemeGoodsChangeHandler'])
Z([3,'takeAwayThemeGoodsOverlimitHandler'])
Z([3,'takeAwayThemePreviewGoodsHandler'])
Z([3,'takeAwayThemeGoodsRelativeToViewportHandler'])
Z([[7],[3,'choosedGoods']])
Z(z[42])
Z([[6],[[6],[[7],[3,'goodsInfo']],[[7],[3,'id']]],[3,'goods']])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'banner']],[3,'showSoldNum']],[1,undefined]],[[6],[[7],[3,'banner']],[3,'showSoldNum']],[1,true]])
Z(z[15])
Z([[6],[[7],[3,'tag']],[3,'id']])
Z(z[33])
Z([3,'takeAway-body__goods--scroll-container-tpl'])
Z([[7],[3,'isFetching']])
Z([3,'goods-skeleton'])
Z(z[33])
Z([3,'no-goods'])
Z(z[43])
Z([3,'takeAwayThemeClosePreviewHandler'])
Z(z[44])
Z(z[47])
Z([[7],[3,'currentActiveGoods']])
Z([[7],[3,'showGoodsPreview']])
Z([[6],[[7],[3,'currentActiveGoods']],[3,'tagAlias']])
Z([[6],[[7],[3,'currentActiveGoods']],[3,'tagId']])
Z([[2,'||'],[[2,'!'],[[7],[3,'isMultiStore']]],[[6],[[7],[3,'CURRENT_GLOBAL_SHOP']],[3,'is_opening']]])
Z([[7],[3,'alias']])
Z([[7],[3,'allChoosedNum']])
Z([[7],[3,'allChoosedPrice']])
Z([3,'takeAwayThemeOrderHanlder'])
Z([3,'takeAwayThemeToggleCartHandler'])
Z([3,'theme-new-takeAway--bottom'])
Z([3,'bottom-bar-container'])
Z([[7],[3,'startfee']])
Z([[7],[3,'cartGoods']])
Z([3,'takeAwayThemeCartGoodsChangeHandler'])
Z([3,'takeAwayThemeClearCartHandler'])
Z(z[72])
Z(z[74])
Z([[7],[3,'showCart']])
Z(z[76])
Z([3,'takeAwayThemeDialogCloseHandler'])
Z(z[5])
Z(z[6])
Z([[7],[3,'showUmpDialog']])
Z([3,'takeAwayThemeSkuClickHandler'])
Z([3,'takeAwayThemeSkuCloseHandler'])
Z([3,'加入购物车'])
Z(z[63])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'currentActiveGoods']],[3,'hideStock']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'currentActiveGoods']],[3,'sku']],[3,'hideStock']],[1,1]]])
Z(z[33])
Z([[7],[3,'showTakeAwaySku']])
Z(z[22])
Z([[6],[[7],[3,'currentActiveGoods']],[3,'sku']])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_13);return __WXML_GLOBAL__.ops_cached.$gwx11_13
}
function gz$gwx11_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_14)return __WXML_GLOBAL__.ops_cached.$gwx11_14
__WXML_GLOBAL__.ops_cached.$gwx11_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-skeleton'])
Z([3,'no-goods'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_14);return __WXML_GLOBAL__.ops_cached.$gwx11_14
}
function gz$gwx11_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_15)return __WXML_GLOBAL__.ops_cached.$gwx11_15
__WXML_GLOBAL__.ops_cached.$gwx11_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-audio-view'])
Z([[6],[[7],[3,'data']],[3,'display']])
Z([3,'__handleWscPageBgAudioTransition'])
Z([a,[3,'background-audio-wrap '],[[2,'?:'],[[6],[[7],[3,'data']],[3,'active']],[1,'background-audio-wrap--active'],[1,'']]])
Z([[6],[[7],[3,'data']],[3,'showTry']])
Z([1,true])
Z([[2,'!'],[[6],[[7],[3,'data']],[3,'isPlay']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_15);return __WXML_GLOBAL__.ops_cached.$gwx11_15
}
function gz$gwx11_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_16)return __WXML_GLOBAL__.ops_cached.$gwx11_16
__WXML_GLOBAL__.ops_cached.$gwx11_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wsc-page'])
Z([[8],'data',[[6],[[7],[3,'wscpage']],[3,'bgAudio']]])
Z([3,'background-audio-view'])
Z([3,'van-toast'])
Z([3,'van-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_16);return __WXML_GLOBAL__.ops_cached.$gwx11_16
}
function gz$gwx11_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_17)return __WXML_GLOBAL__.ops_cached.$gwx11_17
__WXML_GLOBAL__.ops_cached.$gwx11_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theme-ribecaCustom'])
Z([3,'scroll-view_H'])
Z([[6],[[7],[3,'theme']],[3,'showShopCart']])
Z([3,'ribecaToggleMenuList'])
Z([[6],[[7],[3,'theme']],[3,'menuList']])
Z([[6],[[7],[3,'theme']],[3,'menuIcon']])
Z([[6],[[7],[3,'theme']],[3,'menuIconTop']])
Z([[6],[[7],[3,'theme']],[3,'showMenu']])
Z([[6],[[7],[3,'theme']],[3,'showMenuList']])
Z(z[3])
Z([[6],[[7],[3,'theme']],[3,'imageAdList']])
Z([[6],[[7],[3,'theme']],[3,'showContactCustomerService']])
Z([[6],[[7],[3,'theme']],[3,'showMemberCenter']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx11_17);return __WXML_GLOBAL__.ops_cached.$gwx11_17
}
function gz$gwx11_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_18)return __WXML_GLOBAL__.ops_cached.$gwx11_18
__WXML_GLOBAL__.ops_cached.$gwx11_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMenu']])
Z([[9],[[8],'menuList',[[7],[3,'menuList']]],[[8],'showMenuList',[[7],[3,'showMenuList']]]])
Z([3,'menu-list'])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx11_18);return __WXML_GLOBAL__.ops_cached.$gwx11_18
}
function gz$gwx11_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_19)return __WXML_GLOBAL__.ops_cached.$gwx11_19
__WXML_GLOBAL__.ops_cached.$gwx11_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ribrcapics__wrapper'])
Z([[2,'||'],[[7],[3,'showMemberCenter']],[[7],[3,'showContactCustomerService']]])
Z([3,'ribrcapics__text-item'])
Z([[7],[3,'showContactCustomerService']])
Z([[7],[3,'showMemberCenter']])
Z([[7],[3,'showBottomIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_19);return __WXML_GLOBAL__.ops_cached.$gwx11_19
}
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={"p_./packages/showcase-template/@vant/weapp/dist/tag/index.wxs":np_0,"p_./packages/showcase-template/components/showcase/takeaway-bottom/index.wxs":np_1,"p_./packages/showcase-template/components/showcase/takeaway-cart/index.wxs":np_2,"p_./packages/showcase-template/components/showcase/takeaway-detail/index.wxs":np_3,"p_./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/showcase-template/@vant/weapp/dist/tag/index.wxs");
f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/showcase-template/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/showcase-template/@vant/weapp/dist/tag/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/showcase-template/components/showcase/takeaway-bottom/index.wxml']={};
f_['./packages/showcase-template/components/showcase/takeaway-bottom/index.wxml']['utils'] =f_['./packages/showcase-template/components/showcase/takeaway-bottom/index.wxs'] || nv_require("p_./packages/showcase-template/components/showcase/takeaway-bottom/index.wxs");
f_['./packages/showcase-template/components/showcase/takeaway-bottom/index.wxml']['utils']();

f_['./packages/showcase-template/components/showcase/takeaway-bottom/index.wxs'] = nv_require("p_./packages/showcase-template/components/showcase/takeaway-bottom/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/showcase-template/components/showcase/takeaway-cart/index.wxml']={};
f_['./packages/showcase-template/components/showcase/takeaway-cart/index.wxml']['utils'] =f_['./packages/showcase-template/components/showcase/takeaway-cart/index.wxs'] || nv_require("p_./packages/showcase-template/components/showcase/takeaway-cart/index.wxs");
f_['./packages/showcase-template/components/showcase/takeaway-cart/index.wxml']['utils']();

f_['./packages/showcase-template/components/showcase/takeaway-cart/index.wxs'] = nv_require("p_./packages/showcase-template/components/showcase/takeaway-cart/index.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/showcase-template/components/showcase/takeaway-detail/index.wxml']={};
f_['./packages/showcase-template/components/showcase/takeaway-detail/index.wxml']['utils'] =f_['./packages/showcase-template/components/showcase/takeaway-detail/index.wxs'] || nv_require("p_./packages/showcase-template/components/showcase/takeaway-detail/index.wxs");
f_['./packages/showcase-template/components/showcase/takeaway-detail/index.wxml']['utils']();

f_['./packages/showcase-template/components/showcase/takeaway-detail/index.wxs'] = nv_require("p_./packages/showcase-template/components/showcase/takeaway-detail/index.wxs");
function np_3(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml']={};
f_['./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml']['utils'] =f_['./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxs'] || nv_require("p_./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxs");
f_['./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml']['utils']();

f_['./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxs'] = nv_require("p_./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

var x=['./packages/showcase-template/@vant/weapp/dist/tag/index.wxml','./packages/showcase-template/category-double11/index.wxml','./packages/showcase-template/components/showcase/components/input-number/index.wxml','./packages/showcase-template/components/showcase/takeaway-bottom/index.wxml','./packages/showcase-template/components/showcase/takeaway-cart/index.wxml','./packages/showcase-template/components/showcase/takeaway-detail/index.wxml','./packages/showcase-template/default/index.wxml','./packages/showcase-template/index.wxml','./default/index.wxml','./new-take-away/index.wxml','./ribeca/index.wxml','./category-double11/index.wxml','./pages/common/wsc-page/index.wxml','./packages/showcase-template/new-take-away/components/takeawat-coupon/index.wxml','./packages/showcase-template/new-take-away/components/takeaway-dialog/index.wxml','./packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml','../../template/index.wxml','./packages/showcase-template/new-take-away/components/takeaway-header/index.wxml','./packages/showcase-template/new-take-away/index.wxml','./template/index.wxml','./packages/showcase-template/new-take-away/template/index.wxml','./packages/showcase-template/pages/common/wsc-page/components/background-audio-manager/index.wxml','./packages/showcase-template/pages/common/wsc-page/index.wxml','./components/background-audio-manager/index.wxml','./packages/showcase-template/ribeca/index.wxml','./packages/showcase-template/ribeca/ribeca-menu/index.wxml','./packages/showcase-template/ribeca/ribeca-pics/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_n('slot')
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["theme-category-double11"]=function(e,s,r,gg){
var z=gz$gwx11_2()
var b=x[1]+':theme-category-double11'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/category-double11/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,5,fE,oD,gg)){cI.wxVkey=1
var oJ=_mz(z,'showcase-search',['class',6,'componentData',1],[],fE,oD,gg)
_(cI,oJ)
}
else if(_oz(z,8,fE,oD,gg)){cI.wxVkey=2
var lK=_mz(z,'sc-category',['bind:contactback',9,'bind:navigate',1,'componentData',2],[],fE,oD,gg)
_(cI,lK)
}
else if(_oz(z,12,fE,oD,gg)){cI.wxVkey=3
var aL=_mz(z,'sc-double-eleven',['bind:contactback',13,'bind:navigate',1,'componentData',2],[],fE,oD,gg)
_(cI,aL)
}
cI.wxXCkey=1
cI.wxXCkey=3
cI.wxXCkey=3
cI.wxXCkey=3
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,3,xC,e,s,gg,oB,'item','index','unique')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx11_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx11_3()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,1,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,oH)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx11_4()
var tM=_n('view')
_rz(z,tM,'class',0,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,1,e,s,gg)){eN.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){eN.wxVkey=2
}
else{eN.wxVkey=3
var bO=_mz(z,'a',['bind:next',4,'scene',1],[],e,s,gg)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
_(r,tM)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["cart-row"]=function(e,s,r,gg){
var z=gz$gwx11_5()
var b=x[4]+':cart-row'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/components/showcase/takeaway-cart/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',6,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
var oD=_mz(z,'a',['bind:change',8,'class',1,'data-alias',2,'data-sku-id',3,'max',4,'min',5,'value',6],[],e,s,gg)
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
var m4=function(e,s,r,gg){
var z=gz$gwx11_5()
var xQ=_v()
_(r,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_v()
_(hU,cW)
if(_oz(z,2,cT,fS,gg)){cW.wxVkey=1
var oX=_v()
_(cW,oX)
var lY=_oz(z,4,cT,fS,gg)
var aZ=_gd(x[4],lY,e_,d_)
if(aZ){
var t1=_1z(z,3,cT,fS,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[4],1,567)
}
cW.wxXCkey=1
return hU
}
xQ.wxXCkey=2
_2z(z,0,oR,e,s,gg,xQ,'item','index','index')
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx11_6()
var b3=_mz(z,'a',['bind:close',0,'show',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',2,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,3,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,4,e,s,gg)){o6.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',5,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,6,e,s,gg)){h9.wxVkey=1
var cAB=_mz(z,'b',['class',7,'plain',1,'type',2],[],e,s,gg)
_(h9,cAB)
}
else{h9.wxVkey=2
var oBB=_mz(z,'b',['class',11,'plain',1,'type',2],[],e,s,gg)
_(h9,oBB)
}
var o0=_v()
_(c8,o0)
if(_oz(z,14,e,s,gg)){o0.wxVkey=1
var lCB=_mz(z,'b',['class',15,'plain',1,'type',2],[],e,s,gg)
_(o0,lCB)
}
h9.wxXCkey=1
h9.wxXCkey=3
h9.wxXCkey=3
o0.wxXCkey=1
o0.wxXCkey=3
_(o6,c8)
}
var f7=_v()
_(o4,f7)
if(_oz(z,18,e,s,gg)){f7.wxVkey=1
}
var aDB=_mz(z,'c',['bind:change',19,'bind:overlimit',1,'class',2,'disabled',3,'isMinusShow',4,'isValueShow',5,'max',6,'min',7,'value',8],[],e,s,gg)
_(o4,aDB)
x5.wxXCkey=1
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
_(b3,o4)
_(r,b3)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["theme-default"]=function(e,s,r,gg){
var z=gz$gwx11_7()
var b=x[6]+':theme-default'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/default/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['bindscroll',1,'bindscrolltolower',1,'bindscrolltoupper',2,'lowerThreshold',3,'scrollIntoView',4,'scrollY',5,'style',6],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,9,e,s,gg)
var fE=_gd(x[6],oD,e_,d_)
if(fE){
var cF=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[6],1,331)
var hG=_mz(z,'van-tabs',['bind:change',10,'sticky',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('van-tab')
_rz(z,eN,'title',14,lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,15,lK,oJ,gg)){bO.wxVkey=1
var oP=_n('van-loading')
_(bO,oP)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,12,cI,e,s,gg,oH,'item','index','')
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["banner"]=function(e,s,r,gg){
var z=gz$gwx11_7()
var b=x[6]+':banner'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/default/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx11_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx11_8()
var bGB=e_[x[7]].i
_ai(bGB,x[8],e_,x[7],1,1)
_ai(bGB,x[9],e_,x[7],1,37)
_ai(bGB,x[10],e_,x[7],1,79)
_ai(bGB,x[11],e_,x[7],1,114)
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
}
var xIB=_mz(z,'page-container',['class',1,'fixedBottom',1,'forbidCopyright',2,'openCustomNav',3,'pageBgColor',4,'showServiceDue',5,'showShopStatus',6,'showStoreSwitch',7,'titleText',8],[],e,s,gg)
var oNB=_mz(z,'salesman-cube',['bind:set-share',10,'needBindRelation',1,'scenes',2],[],e,s,gg)
_(xIB,oNB)
var cOB=_n('view')
_rz(z,cOB,'class',13,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,14,e,s,gg)){oPB.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',15,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,16,e,s,gg)){tSB.wxVkey=1
var eTB=_v()
_(tSB,eTB)
var bUB=_oz(z,18,e,s,gg)
var oVB=_gd(x[7],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[7],1,1063)
}
else if(_oz(z,19,e,s,gg)){tSB.wxVkey=2
var oXB=_v()
_(tSB,oXB)
var fYB=_oz(z,21,e,s,gg)
var cZB=_gd(x[7],fYB,e_,d_)
if(cZB){
var h1B=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[7],1,1414)
}
else{tSB.wxVkey=3
var o2B=_v()
_(tSB,o2B)
var c3B=_oz(z,24,e,s,gg)
var o4B=_gd(x[7],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[7],1,1814)
}
tSB.wxXCkey=1
_(oPB,aRB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,25,e,s,gg)){lQB.wxVkey=1
var a6B=_n('floating-nav')
_(lQB,a6B)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
}
var t7B=_n('van-toast')
_rz(z,t7B,'id',26,e,s,gg)
_(cOB,t7B)
var e8B=_n('van-notify')
_rz(z,e8B,'id',27,e,s,gg)
_(cOB,e8B)
oPB.wxXCkey=1
oPB.wxXCkey=3
_(xIB,cOB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,28,e,s,gg)){oJB.wxVkey=1
var b9B=_n('shop-pop-manager')
_rz(z,b9B,'source',29,e,s,gg)
_(oJB,b9B)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,30,e,s,gg)){fKB.wxVkey=1
var o0B=_n('collect-gift')
_(fKB,o0B)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,31,e,s,gg)){cLB.wxVkey=1
var xAC=_n('marketing-page-icon')
_(cLB,xAC)
}
var hMB=_v()
_(xIB,hMB)
if(_oz(z,32,e,s,gg)){hMB.wxVkey=1
var oBC=_n('custom-tab-bar')
_(hMB,oBC)
}
oJB.wxXCkey=1
oJB.wxXCkey=3
fKB.wxXCkey=1
fKB.wxXCkey=3
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
_(r,xIB)
_ai(bGB,x[12],e_,x[7],1,2435)
var fCC=_v()
_(r,fCC)
var cDC=_oz(z,34,e,s,gg)
var hEC=_gd(x[7],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[7],1,2497)
oHB.wxXCkey=1
bGB.pop()
bGB.pop()
bGB.pop()
bGB.pop()
bGB.pop()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[x[8],x[9],x[10],x[11],x[12]],ic:[]}
d_[x[13]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx11_9()
var oHC=_mz(z,'a',['authTypeList',0,'bind:next',1,'btnClass',1,'scene',2],[],e,s,gg)
_(r,oHC)
return r
}
e_[x[13]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx11_10()
var aJC=_mz(z,'a',['bind:close',0,'position',1,'show',1],[],e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',3,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,4,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,5,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'b',['class',6,'plain',1,'type',2],[],e,s,gg)
_(bMC,oNC)
}
eLC.wxXCkey=1
bMC.wxXCkey=1
bMC.wxXCkey=3
_(aJC,tKC)
_(r,aJC)
return r
}
e_[x[14]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx11_11()
var oPC=e_[x[15]].i
_ai(oPC,x[16],e_,x[15],1,1)
var fQC=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,2,e,s,gg)){cRC.wxVkey=1
var hSC=_v()
_(cRC,hSC)
var oTC=_oz(z,3,e,s,gg)
var cUC=_gd(x[15],oTC,e_,d_)
if(cUC){
var oVC={}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[15],1,141)
}
else{cRC.wxVkey=2
var lWC=_n('view')
_rz(z,lWC,'class',5,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,6,e,s,gg)){aXC.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',7,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,8,e,s,gg)){o4C.wxVkey=1
var c6C=_mz(z,'van-tag',['class',9,'plain',1,'type',2],[],e,s,gg)
_(o4C,c6C)
}
else{o4C.wxVkey=2
var h7C=_mz(z,'van-tag',['class',13,'plain',1,'type',2],[],e,s,gg)
_(o4C,h7C)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,16,e,s,gg)){f5C.wxVkey=1
var o8C=_mz(z,'van-tag',['class',17,'plain',1,'type',2],[],e,s,gg)
_(f5C,o8C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
_(aXC,x3C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,20,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,21,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(lWC,b1C)
if(_oz(z,22,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(lWC,o2C)
if(_oz(z,23,e,s,gg)){o2C.wxVkey=1
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
o2C.wxXCkey=1
_(cRC,lWC)
var c9C=_mz(z,'input-number',['bind:change',24,'bind:overlimit',1,'class',2,'disabled',3,'isMinusShow',4,'isValueShow',5,'max',6,'min',7,'value',8],[],e,s,gg)
_(cRC,c9C)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
_(r,fQC)
oPC.pop()
return r
}
e_[x[15]]={f:m10,j:[],i:[],ti:[x[16]],ic:[]}
d_[x[17]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx11_12()
var lAD=_n('view')
_rz(z,lAD,'class',0,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',1,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,2,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,3,e,s,gg)){bED.wxVkey=1
var oFD=_n('view')
_rz(z,oFD,'class',4,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,5,e,s,gg)){xGD.wxVkey=1
}
else{xGD.wxVkey=2
var oHD=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var fID=_mz(z,'a',['class',9,'plain',1,'type',2],[],e,s,gg)
_(oHD,fID)
_(xGD,oHD)
}
var cJD=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var hKD=_mz(z,'b',['class',14,'name',1],[],e,s,gg)
_(cJD,hKD)
_(oFD,cJD)
xGD.wxXCkey=1
xGD.wxXCkey=3
_(bED,oFD)
}
eDD.wxXCkey=1
bED.wxXCkey=1
bED.wxXCkey=3
_(lAD,tCD)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,16,e,s,gg)){aBD.wxVkey=1
var oLD=_n('view')
_rz(z,oLD,'class',17,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,18,e,s,gg)){cMD.wxVkey=1
}
else{cMD.wxVkey=2
var oND=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var lOD=_mz(z,'b',['class',22,'name',1],[],e,s,gg)
_(oND,lOD)
_(cMD,oND)
}
cMD.wxXCkey=1
cMD.wxXCkey=3
_(aBD,oLD)
}
var aPD=_mz(z,'b',['bindtap',24,'class',1,'name',2],[],e,s,gg)
_(lAD,aPD)
aBD.wxXCkey=1
aBD.wxXCkey=3
_(r,lAD)
return r
}
e_[x[17]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
d_[x[18]]["theme-new-takeAway"]=function(e,s,r,gg){
var z=gz$gwx11_13()
var b=x[18]+':theme-new-takeAway'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/new-take-away/index.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
var xC=_mz(z,'takeaway-header',['bind:search',1,'bind:show',1,'class',2,'logo',3,'noticeContent',4,'promotionStr',5,'shopStyle',6,'showHomepageUrl',7,'showRecordUrl',8,'showSwitchOfflineShop',9,'title',10],[],e,s,gg)
_(r,xC)
var oD=_n('view')
_rz(z,oD,'class',12,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bind:tap',16,'class',1,'id',2],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,19,oH,hG,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,20,oH,hG,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,14,cF,e,s,gg,fE,'tag','index','{{ tag.alias }}')
var eN=_n('view')
_rz(z,eN,'class',21,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,22,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,26,fS,oR,gg)){oV.wxVkey=1
var cW=_mz(z,'takeaway-coupon',['bind:take',27,'coupon',1],[],fS,oR,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
return cT
}
oP.wxXCkey=4
_2z(z,24,xQ,e,s,gg,oP,'coupon','index','{{ coupon.id }}')
var oX=_mz(z,'scroll-view',['bind:scroll',29,'bind:touchstart',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,34,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_n('view')
_rz(z,o6,'class',38,b3,e2,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,39,b3,e2,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'takeaway-goods',['bind:change',43,'bind:overlimit',1,'bind:preview',2,'bind:relative-to-viewport',3,'choosedGoods',4,'goodsId',5,'goodsInfo',6,'showSoldNum',7,'tagAlias',8,'tagId',9],[],cAB,o0,gg)
_(oBB,aDB)
return oBB
}
c8.wxXCkey=4
_2z(z,41,h9,b3,e2,gg,c8,'id','index','{{ id }}')
}
else{f7.wxVkey=2
var tEB=_n('view')
_rz(z,tEB,'class',54,b3,e2,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,55,b3,e2,gg)){eFB.wxVkey=1
var bGB=_v()
_(eFB,bGB)
var oHB=_oz(z,56,b3,e2,gg)
var xIB=_gd(x[18],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[18],1,3087)
}
else{eFB.wxVkey=2
var fKB=_v()
_(eFB,fKB)
var cLB=_oz(z,58,b3,e2,gg)
var hMB=_gd(x[18],cLB,e_,d_)
if(hMB){
var oNB={}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[18],1,3139)
}
eFB.wxXCkey=1
_(f7,tEB)
}
f7.wxXCkey=1
f7.wxXCkey=3
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,36,t1,e,s,gg,aZ,'tag','index','{{ tag.alias }}')
lY.wxXCkey=1
_(eN,oX)
bO.wxXCkey=1
_(oD,eN)
_(r,oD)
var cOB=_mz(z,'takeaway-detail',['bind:change',59,'bind:close-preview',1,'bind:overlimit',2,'choosedGoods',3,'goodsInfo',4,'show',5,'tagAlias',6,'tagId',7],[],e,s,gg)
_(r,cOB)
var oB=_v()
_(r,oB)
if(_oz(z,67,e,s,gg)){oB.wxVkey=1
var oPB=_mz(z,'takeaway-bottom',['alias',68,'allChoosedNum',1,'allChoosedPrice',2,'bind:order',3,'bind:toggleCart',4,'class',5,'iphonexClass',6,'startFee',7,'takeoutCartData',8],[],e,s,gg)
_(oB,oPB)
}
var lQB=_mz(z,'takeaway-cart',['bind:change',77,'bind:clear',1,'bind:toggle',2,'iphonexClass',3,'showTakeoutCart',4,'takeoutCartData',5],[],e,s,gg)
_(r,lQB)
var aRB=_mz(z,'takeaway-dialog',['bind:close',83,'notice',1,'promotionStr',2,'show',3],[],e,s,gg)
_(r,aRB)
var tSB=_mz(z,'base-sku',['bind:buy',87,'bind:sku-close',1,'buyText',2,'goods',3,'hideStock',4,'resetStepperOnHide',5,'show',6,'showAddCartBtn',7,'sku',8,'themeClass',9],[],e,s,gg)
_(r,tSB)
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx11_13()
var eRD=e_[x[18]].i
_ai(eRD,x[19],e_,x[18],1,1)
eRD.pop()
return r
}
e_[x[18]]={f:m12,j:[],i:[],ti:[x[19]],ic:[]}
d_[x[20]]={}
d_[x[20]]["goods-skeleton"]=function(e,s,r,gg){
var z=gz$gwx11_14()
var b=x[20]+':goods-skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/new-take-away/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[20]]["no-goods"]=function(e,s,r,gg){
var z=gz$gwx11_14()
var b=x[20]+':no-goods'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/new-take-away/template/index.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx11_14()
return r
}
e_[x[20]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["background-audio-view"]=function(e,s,r,gg){
var z=gz$gwx11_15()
var b=x[21]+':background-audio-view'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/pages/common/wsc-page/components/background-audio-manager/index.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtransitionend',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
else{oD.wxVkey=2
var fE=_v()
_(oD,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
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
var m14=function(e,s,r,gg){
var z=gz$gwx11_15()
return r
}
e_[x[21]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["wsc-page"]=function(e,s,r,gg){
var z=gz$gwx11_16()
var b=x[22]+':wsc-page'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/pages/common/wsc-page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,2,e,s,gg)
var oD=_gd(x[22],xC,e_,d_)
if(oD){
var fE=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[22],1,126)
var cF=_n('van-toast')
_rz(z,cF,'id',3,e,s,gg)
_(r,cF)
var hG=_n('van-notify')
_rz(z,hG,'id',4,e,s,gg)
_(r,hG)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx11_16()
var oVD=e_[x[22]].i
_ai(oVD,x[23],e_,x[22],1,1)
oVD.pop()
return r
}
e_[x[22]]={f:m15,j:[],i:[],ti:[x[23]],ic:[]}
d_[x[24]]={}
d_[x[24]]["theme-ribecaCustom"]=function(e,s,r,gg){
var z=gz$gwx11_17()
var b=x[24]+':theme-ribecaCustom'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/ribeca/index.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
var oB=_n('scroll-view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_mz(z,'ribeca-menu',['bind:toggleMenuList',3,'menuList',1,'menuIcon',2,'menuIconTop',3,'showMenu',4,'showMenuList',5],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'ribeca-pics',['bind:toggleMenuList',9,'picList',1,'showContactCustomerService',2,'showMemberCenter',3,'showMenuList',4],[],e,s,gg)
_(oB,fE)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx11_17()
return r
}
e_[x[24]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
d_[x[25]]["menu-list"]=function(e,s,r,gg){
var z=gz$gwx11_18()
var b=x[25]+':menu-list'
r.wxVkey=b
gg.f=$gdc(f_["./packages/showcase-template/ribeca/ribeca-menu/index.wxml"],"",1)
if(p_[b]){_wl(b,x[25]);return}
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
var z=gz$gwx11_18()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_v()
_(hYD,oZD)
var c1D=_oz(z,2,e,s,gg)
var o2D=_gd(x[25],c1D,e_,d_)
if(o2D){
var l3D=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oZD.wxXCkey=3
o2D(l3D,l3D,oZD,gg)
gg.f=cur_globalf
}
else _w(c1D,x[25],1,207)
}
hYD.wxXCkey=1
return r
}
e_[x[25]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx11_19()
var t5D=_n('view')
_rz(z,t5D,'class',0,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',2,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,3,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,4,e,s,gg)){o0D.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
_(e6D,o8D)
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,5,e,s,gg)){b7D.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
_(r,t5D)
return r
}
e_[x[26]]={f:m18,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/showcase-template/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/@vant/weapp/dist/tag/index.wxml'] = [$gwx11, './packages/showcase-template/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/showcase-template/@vant/weapp/dist/tag/index.wxml'] = $gwx11( './packages/showcase-template/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/showcase-template/components/showcase/components/input-number/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/components/showcase/components/input-number/index.wxml'] = [$gwx11, './packages/showcase-template/components/showcase/components/input-number/index.wxml'];else __wxAppCode__['packages/showcase-template/components/showcase/components/input-number/index.wxml'] = $gwx11( './packages/showcase-template/components/showcase/components/input-number/index.wxml' );
		__wxAppCode__['packages/showcase-template/components/showcase/takeaway-bottom/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/components/showcase/takeaway-bottom/index.wxml'] = [$gwx11, './packages/showcase-template/components/showcase/takeaway-bottom/index.wxml'];else __wxAppCode__['packages/showcase-template/components/showcase/takeaway-bottom/index.wxml'] = $gwx11( './packages/showcase-template/components/showcase/takeaway-bottom/index.wxml' );
		__wxAppCode__['packages/showcase-template/components/showcase/takeaway-cart/index.json'] = {"component":true,"usingComponents":{"a":"../components/input-number/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/components/showcase/takeaway-cart/index.wxml'] = [$gwx11, './packages/showcase-template/components/showcase/takeaway-cart/index.wxml'];else __wxAppCode__['packages/showcase-template/components/showcase/takeaway-cart/index.wxml'] = $gwx11( './packages/showcase-template/components/showcase/takeaway-cart/index.wxml' );
		__wxAppCode__['packages/showcase-template/components/showcase/takeaway-detail/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../@vant/weapp/dist/tag/index","c":"../components/input-number/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/components/showcase/takeaway-detail/index.wxml'] = [$gwx11, './packages/showcase-template/components/showcase/takeaway-detail/index.wxml'];else __wxAppCode__['packages/showcase-template/components/showcase/takeaway-detail/index.wxml'] = $gwx11( './packages/showcase-template/components/showcase/takeaway-detail/index.wxml' );
		__wxAppCode__['packages/showcase-template/index.json'] = {"navigationBarTitleText":"首页","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"ribeca-menu":"./ribeca/ribeca-menu/index","ribeca-pics":"./ribeca/ribeca-pics/index","takeaway-header":"./new-take-away/components/takeaway-header/index","takeaway-dialog":"./new-take-away/components/takeaway-dialog/index","takeaway-coupon":"./new-take-away/components/takeawat-coupon/index","takeaway-goods":"./new-take-away/components/takeaway-goods/index","takeaway-detail":"./components/showcase/takeaway-detail/index","takeaway-bottom":"./components/showcase/takeaway-bottom/index","takeaway-cart":"./components/showcase/takeaway-cart/index","shop-pop-manager":"../async-minor/components/shop-pop-manager/index","salesman-cube":"../async-main/components/showcase/components/salesman-cube/index","marketing-page-icon":"../async-minor/components/ump/marketing-page/icon/index","sc-category":"../async-minor/components/showcase/category/index","sc-double-eleven":"../async-minor/components/showcase/double-eleven/index","showcase-search":"../async-usecenter/components/showcase/search/index","custom-tab-bar":"/custom-tab-bar-v2/index","van-tabs":"../async-main/vant-weapp/dist/tabs/index","van-tab":"../async-main/vant-weapp/dist/tab/index","van-loading":"../async-main/@vant/weapp/dist/loading/index","base-sku":"../async-main/common/components/base-sku/index","van-toast":"../async-main/@vant/weapp/dist/toast/index","van-notify":"../async-main/@vant/weapp/dist/notify/index","page-container":"/pages/common/page-container/index","floating-nav":"../async-main/components/showcase/components/floating-nav/index","collect-gift":"../async-minor/components/ump/collect-gift/entry-in-homepage/index","_":"../../components/_/index"},"componentPlaceholder":{"shop-pop-manager":"_","salesman-cube":"_","marketing-page-icon":"_","sc-category":"_","sc-double-eleven":"_","showcase-search":"_","van-tabs":"_","van-tab":"_","van-loading":"_","base-sku":"_","van-toast":"_","van-notify":"_","floating-nav":"_","collect-gift":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/index.wxml'] = [$gwx11, './packages/showcase-template/index.wxml'];else __wxAppCode__['packages/showcase-template/index.wxml'] = $gwx11( './packages/showcase-template/index.wxml' );
		__wxAppCode__['packages/showcase-template/new-take-away/components/takeawat-coupon/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/new-take-away/components/takeawat-coupon/index.wxml'] = [$gwx11, './packages/showcase-template/new-take-away/components/takeawat-coupon/index.wxml'];else __wxAppCode__['packages/showcase-template/new-take-away/components/takeawat-coupon/index.wxml'] = $gwx11( './packages/showcase-template/new-take-away/components/takeawat-coupon/index.wxml' );
		__wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-dialog/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../@vant/weapp/dist/tag/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-dialog/index.wxml'] = [$gwx11, './packages/showcase-template/new-take-away/components/takeaway-dialog/index.wxml'];else __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-dialog/index.wxml'] = $gwx11( './packages/showcase-template/new-take-away/components/takeaway-dialog/index.wxml' );
		__wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-goods/index.json'] = {"component":true,"usingComponents":{"van-tag":"../../../@vant/weapp/dist/tag/index","input-number":"../../../components/showcase/components/input-number/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml'] = [$gwx11, './packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml'];else __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml'] = $gwx11( './packages/showcase-template/new-take-away/components/takeaway-goods/index.wxml' );
		__wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-header/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/tag/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-header/index.wxml'] = [$gwx11, './packages/showcase-template/new-take-away/components/takeaway-header/index.wxml'];else __wxAppCode__['packages/showcase-template/new-take-away/components/takeaway-header/index.wxml'] = $gwx11( './packages/showcase-template/new-take-away/components/takeaway-header/index.wxml' );
		__wxAppCode__['packages/showcase-template/ribeca/ribeca-menu/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/ribeca/ribeca-menu/index.wxml'] = [$gwx11, './packages/showcase-template/ribeca/ribeca-menu/index.wxml'];else __wxAppCode__['packages/showcase-template/ribeca/ribeca-menu/index.wxml'] = $gwx11( './packages/showcase-template/ribeca/ribeca-menu/index.wxml' );
		__wxAppCode__['packages/showcase-template/ribeca/ribeca-pics/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/showcase-template/ribeca/ribeca-pics/index.wxml'] = [$gwx11, './packages/showcase-template/ribeca/ribeca-pics/index.wxml'];else __wxAppCode__['packages/showcase-template/ribeca/ribeca-pics/index.wxml'] = $gwx11( './packages/showcase-template/ribeca/ribeca-pics/index.wxml' );
	
	define("packages/showcase-template/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[1886],exports.modules={Fvgl:function(e,t,a){t.a={themes:["default","takeAway","convenienceStore","feature","topNav","ribecaCustom","category-double11"]}},IzBn:function(e,t,a){var s=a("Fcif"),i=a("JQZX"),o=a("AqAW"),h=a("a1Mm"),r=a("vB9s"),n=a("9KEa"),{version:d,SDKVersion:l}=(getApp(),Object(n.b)());function c(e,t,a){if(void 0===a&&(a="0"),(t-=(e+="").length)<=0)return e;for(var s="";1&t&&(s+=a),t>>=1;)a+=a;return s+e}function g(e){return e.replace(/(\d+)\.(\d+)\.(\d+)/g,(e,t,a,s)=>""+t+c(a,3)+c(s,3))}var p=a("+I+c"),u=a("DXKY"),m=a("tqDJ"),_=a("J8p1"),f=a("1Uvd"),T=a("RY8z"),v=a("2wjL"),S=a("Fvgl"),w=a("hHpg"),I=a("9ZMt"),b=a("MLLI"),y=Object(b.b)(),D={bottom:58,height:32,left:278,right:365,top:26,width:87},C={inited:!1,rectInfo:{}},k=()=>{var e,{statusBarHeight:t=20,system:a}=y,s=t+(/android/i.test(a)?48:44);try{e=I.default.$native.getMenuButtonBoundingClientRect()}catch(e){}return e||(e=Object.create(null)),e.top=e.top||s,C.rectInfo=e,C.inited=!0,e},O=Object.create(null);function A(){var{top:e,height:t}=O,{statusBarHeight:a=20}=y,s=e-a+6+t+a;return s<=105?s:105}Object.keys(D).forEach(e=>{Object.defineProperty(O,e,{get(){if(!C.inited||!C.rectInfo[e]&&"canUseNav"!==e){var t=k()[e];return t||!1===t?t:(setTimeout(k,300),D[e])}return C.rectInfo[e]}})});var P={__map:{},__sub:[],__list:[],__willStickyComponentList:[],__willStickyComponentChangeSub:[],setCheckItem(e,t,a){void 0===t&&(t=0);var{__list:s=[]}=this,i=s.findIndex(t=>t.key===e);i<0&&(s.push({key:e,weight:t}),this.__list=s),i>-1&&a&&(s[i]={key:e,weight:t},this.__list=s)},getCheckList(e,t,a){var s=e.find(e=>e.key===t)||{weight:0};return a?e.filter(e=>e.weight>=s.weight):e.filter(e=>e.weight<=s.weight)},clearCheckWeightItem(e){var{__list:t=[],__map:a={}}=this;this.getCheckList(t,e,!1).forEach(e=>{delete a[e.key]}),this.__map=a},getHasTop(e){var t=A(),{__map:a={}}=this;for(var s in a)s!==e&&(t+=+a[s].height);return t},getNextTop(e){var{__list:t=[],__map:a={}}=this;return this.getCheckList(t,e,!0).reduce((e,t)=>{var{key:s}=t,i=a[s];return e+(i&&!i.isHide?i.height:0)},A())},hasItem(e){var{__map:t}=this;return Object.prototype.hasOwnProperty.call(t,e)},setItem(e,t,a){var{__map:s={}}=this;if(a){var i=this.getNextTop(e),o={height:t,positionTop:i,nextTop:i+t};this.hasItem(e)||(s[e]=o,this.setSub())}else this.hasItem(e)&&(delete s[e],this.setSub());this.__map=s},setSub(){var{__sub:e}=this;e.forEach(e=>{e.fn.call(e.ctx,{type:"setItem"})})},getItem(e){return this.__map[e]},setControlSub(e,t,a){var{__sub:s=[]}=this;s.findIndex(e=>e.type===a)<0&&(s.push({type:a,ctx:t,fn:e}),this.__sub=s)},delControlSub(e){var{__sub:t=[]}=this,a=t.findIndex(t=>t.type===e);a>-1&&(t.splice(a,1),this.__sub=t)},publicControlSub(e){var{__sub:t=[],__map:a={}}=this,{positionTop:s}=a[e];this.updateMap(),t.forEach(t=>{var{type:i}=t;if(i!==e&&this.hasItem(i)){var{positionTop:o}=a[i],h=o;o>=s&&t.fn.call(t.ctx,{type:"stickyTop",stickyTop:h})}})},updateMap(){var{__map:e}=this;for(var t of Object.keys(e)){var a=this.getNextTop(t),s=e[t];s.positionTop=a,s.nextTop=a+s.height}},setIsShow(e,t){var{__map:a}=this,s=a[e];s&&(s.isHide=!t)},setHeight(e,t){var{__map:a}=this,s=a[e];s&&(s.height=t)},setWillStickyComponent(e){var{name:t,type:a,positionTop:s,elementHeight:i,zIndex:o}=e,h=this.__willStickyComponentList||[];h.some(e=>e.name===t)?h.map(e=>e.positionTop>s?{name:t,type:a,positionTop:s,elementHeight:i,zIndex:o}:e):(h.push({name:t,type:a,positionTop:s,elementHeight:i,zIndex:o}),this.__willStickyComponentList=h,(this.__willStickyComponentChangeSub||[]).forEach(e=>Object.values(e)[0]()))},setWillStickyComponentChangeSub(e,t){var a=this.__willStickyComponentChangeSub||[];a.push({[e]:t});var s=new Set;this.__willStickyComponentChangeSub=a.filter(e=>{var t=Object.keys(e)[0];return!s.has(t)&&s.add(t)})},getWillStickyComponent(){return this.__willStickyComponentList||[]},resetData(){this.__map={},this.__sub=[],this.__list=[],this.__willStickyComponentList=[],this.__willStickyComponentChangeSub=[]}},x=a("6i0Q"),N=a("Ix7h"),G=getApp(),E={fetchTopNavThemeDataSuccess(e){void 0===e&&(e=[]),this.handleTabScrollFn=Object(N.a)(this.handleTabScroll,50),u.a.on("onPageScroll"+this.getPageKey(),this.handleTabScrollFn,this);var t=e.find(e=>"top_nav"===e.type)||{},a=e.find(e=>"search"===e.type)||{showSearchComponent:0,positionType:0},{sub_entry:s=[],show_method:i,slide_setting:o,count:h,color:r}=t;if(s&&0!==s.length){var n=1==+o,d=s.length<4?s.length:Math.min(s.length,h),l={scroll:n,list:s.map((e,t)=>{var{alias:a,title:s}=e;return{id:t,alias:a,title:s,titleStyle:3==+i?"background-color:#fff;color:"+r+";margin-top: 8px;border-radius: 4px;":"color:"+r}}),count:n?h:s.length,color:r,activeStyle:"",type:i,selectedId:0,featureShow:!1,height:44,style:n?"flex: 0 0 "+100/(d+(d<s.length?.5:0))+"%":""},c=1==+a.showSearchComponent,g=c&&1==+a.positionType;g&&(a.zIndex=121),this.setYZData({"theme.topNav":l,"theme.topNavLoading":!0,"theme.topNavSearch":a,"theme.showSearchComponent":c,"theme.topNavFixed":0==+a.show_search_component,"theme.topNavFixedTop":0,"theme.topNavZIndex":120,"theme.topNavFixedNeedDelay":g,"theme.featureComponentsAllLoaded":!1,"theme.feature":[],"theme.pid":"pid"+Math.ceil(1e3*Math.random())}),this.getThemeColor(i),P.setControlSub(this.handelStickyTop,this,"TopNav"),P.setCheckItem("TopNav",110),P.setWillStickyComponent({name:"TopNav",type:"fixed",positionTop:0,elementHeight:44,zIndex:this.zIndex||110}),this.fetchFeatureDetail(0)}},getThemeColor(e){x.a.getThemeColor("general").then(t=>{this.setYZData({"theme.themeColor":t,"theme.topNav.activeStyle":3==+e?"background-color:"+t+";color:#fff;margin-top: 8px;border-radius: 4px;":"color:"+t})})},fetchFeatureDetail(e){var{topNav:t,topNavFixedNeedDelay:a}=this.data.theme,{alias:s}=t.list[+e];return this.setYZData({"theme.topNavLoading":!0},{immediate:!0}),G.request({path:"/wscdeco/feature-detail.json",data:{alias:s,check_chainstore:!0,stage:16,check_multi_store:1,close_chainstore_webview_limit:!0,check_old_home:1}}).then(t=>{null!=t&&t.videoNumberId&&this.getVideoNumberInfo(t.videoNumberId);var{components:i=[]}=t;i[0]&&"config"===i[0].type&&(i=i.slice(1));var o=Array.isArray(i)?i.findIndex(e=>"contact_us"===e.type):-1;if(o>-1){var[h]=i.splice(o,1);i.unshift(h)}_.a.clearShowcaseComponents(this.uniqueKey),this.uniqueKey=s+Object(f.a)(8),_.a.setShowcaseComponents(i,!0,a,this.uniqueKey),this.setYZData({"theme.topNavLoading":!1,"theme.componentsLength":i.length,"theme.uniqueKey":this.uniqueKey,"theme.topNav.selectedId":e,"theme.topNav.featureShow":!0},{immediate:!0,cb:()=>{this.scrollToTabScrollTop(),this._handleZanTabScroll()}})}).catch(e=>{Object(w.a)(e.msg||"微页面详情获取失败～")})},getVideoNumberInfo(e){wx.getChannelsLiveInfo&&wx.getChannelsLiveInfo({finderUserName:e,success:e=>{wx.setStorageSync("channelsLiveInfo",JSON.stringify(e))},fail:e=>{}})},scrollToTabScrollTop(){wx.pageScrollTo({scrollTop:0,duration:0})},_handelZanTabScrollTop(e){var{type:t,stickyTop:a=0}=e;"stickyTop"===t&&this.setYZData({"theme.topNavFixedTop":a},{immediate:!0})},handleTabScroll(e){this.createSelectorQuery().select(".showcase-top-nav").boundingClientRect(t=>{if(t){var a=e.scrollTop===this.currentPageY?"bottom"===this.lastDirection:e.scrollTop>this.currentPageY;this.lastDirection=a?"bottom":"up",this.currentPageY=e.scrollTop;var s=t.height;s&&!this.originHeight&&(this.originHeight=s);var i=P.getHasTop(),o=t.top<(!a&&this.data.theme.topNavFixed?i-this.originHeight-1:i);if(o!==this.data.theme.topNavFixed){P.setItem("TopNav",s,o);var{positionTop:h=0}=P.getItem("TopNav")||{};this.isStartFixed=o,this.stickyTop=h,this.setYZData({"theme.topNavFixedTop":h,"theme.topNavFixed":o},{immediate:!0})}}}).exec()},_handleZanTabScroll(){P.resetData(),P.setControlSub(this.handelStickyTop,this,"TopNav"),P.setCheckItem("TopNav",110),P.setWillStickyComponent({name:"TopNav",type:"fixed",positionTop:0,elementHeight:44,zIndex:this.zIndex||110})},handelStickyTop(e){var{type:t,stickyTop:a=0}=e;"stickyTop"===t&&this.setYZData({"theme.topNavFixedTop":a},{immediate:!0})},handleTabChange(e){var{index:t}=e.detail.payload;this.fetchFeatureDetail(t)}},U=a("hTAu"),j=a("Tewj"),H=["scenes"],L=Object(r.a)({life:["onPageScroll","onPullDownRefresh","onReachBottom"],exclude:[]}),R=getApp(),Y=["packages/home/dashboard/index","packages/home/tab/one","packages/home/tab/two","packages/home/tab/three"],Z=L({},E,{showShowcaseComponents(e,t,a,s,i,o,h,r){void 0===t&&(t=0),void 0===s&&(s=!1),void 0===i&&(i=!1),void 0===o&&(o=!1),void 0===h&&(h={}),void 0===r&&(r=!1);var{scenes:n=""}=h;h=Object(p.a)(h,H);var d=S.a.themes[t]||"";switch(["default","takeAway","topNav","ribecaCustom"].indexOf(d)<0&&(d="feature"),d){case"default":case"takeAway":case"ribecaCustom":var l={fromRoute:encodeURIComponent(this.route)};this.data.id?l.id=this.data.id:this.data.alias&&(l.alias=this.data.alias);var c=getCurrentPages()||[],g={url:v.a.add("/packages/showcase-template/index",l)};c.length>1&&!i?T.a.switchTab(g,"redirect"):wx.reLaunch(g);break;case"feature":case"topNav":var u,m="topNav"===d;Array.isArray(e)&&e.length>=1&&"config"===e[0].type&&([u]=e.splice(0,1),this._setFeaturePageConfigData(u));var w=Array.isArray(e)?e.findIndex(e=>"contact_us"===e.type):-1;if(w>-1){var[I]=e.splice(w,1);e.unshift(I),this._setImData({config:u,contactUsComponent:I,otherParams:h})}else this._setImData({config:u,otherParams:h});var{chainStoreInfo:b={}}=R.getShopInfoSync(),{isMultiOnlineShop:y}=b,D=y?R.getHQKdtId():R.getKdtId(),C={type:d,"theme.feature":[],"theme.extra.kdtId":h.kdtId||R.getKdtId(),"theme.extra.appId":R.getAppId(),"theme.extra.lsKdtId":D,"theme.extra.hqKdtId":R.getExtKdtId(),"theme.extra.buyerId":R.getBuyerId()||"","theme.extra.offlineId":R.getOfflineId()};if(o&&(C["theme.feature"]=e),!o&&!m){this.uniqueKey&&(_.a.clearFirstScreenComponents(this.uniqueKey),_.a.clearShowcaseComponents(this.uniqueKey)),this.uniqueKey=this.__wxExparserNodeId__+Object(f.a)(8)+"&"+n+"&",C["theme.componentsLength"]=e.length,C["theme.uniqueKey"]=this.uniqueKey;var k=e.find(e=>"elevator_navigation"===e.type);r&&!k&&_.a.setFirstScreenComponents(e.slice(0,8),this.uniqueKey),_.a.setShowcaseComponents(e,!1,!1,this.uniqueKey)}this.setYZData(C,{immediate:!0,cb:()=>{m&&this.fetchTopNavThemeDataSuccess(e,a,s)}});}},showcaseHandleGoodsBuy(e){var{alias:t,activityTypes:a=null,timingSaleHideBuyBtnInSku:s,id:i="",goodsId:o=""}=e.detail,h={activityTypes:a,timingSaleHideBuyBtnInSku:s},r={goodsIdForBirthday:i||o};Object(m.a)(t,Object.assign({},h,r)).then(e=>{this.setYZData({"theme.featureSkuData":e})}).catch(e=>{})},onContactBack:T.a.contactBack,_setFeaturePageConfigData(e){void 0===e&&(e={}),R.getShopConfigData().then(t=>{var a={"theme.extra.hideGift":0==+t.gift_plug_status};a.pageBgColor=(1==+e.is_global_setting?t.background_color:e.color)||"",this.setYZData(Object(s.a)({},a))})},_setImData(e){var{config:t,contactUsComponent:a,otherParams:s}=e,i=this.route,o=R.getOfflineId(),h=[R.getImData()];o>0&&h.push(R.getShopInfo()),Promise.all(h).then(e=>{var[h,r]=e,n={kdt_id:s.kdtId||R.getKdtId(),endpoint:h.endpoint,source:"none"};if(r&&(n.site_id=o,n.site_name=r.store&&r.store.name||""),("packages/home/feature/index"===i||"pages/home/feature/index"===i)&&t){var d=a&&a.teamLogo;n.source="page",n.detail=JSON.stringify({title:t.title,desc:t.description,alias:this.data.alias,imgs:d?[d]:[]})}this.setYZData({"theme.extra.sourceParam":JSON.stringify(n),"theme.extra.businessId":h.businessId||"","theme.extra.inTabPage":Y.indexOf(i)>-1})}).catch(e=>{})},onPageScroll(e){u.a.trigger("onPageScroll"+this.getPageKey(),e),j.default.trigger("onPageScroll"+this.getPageKey(),e),this.trigger("sdk:featurePageScroll"+this.getPageKey(),e)},onPullDownRefresh(e){u.a.trigger("onPullDownRefresh"+this.getPageKey(),e)},onReachBottom(e){u.a.trigger("onReachBottom"+this.getPageKey(),e),u.a.trigger("float-share:show"+this.getPageKey())},getPageKey(){return this.__pageEventUniqueKey||(this.__pageEventUniqueKey=Object(U.a)()),this.__pageEventUniqueKey},handleSkuClose(){this.setYZData({"theme.featureSkuData.showGoodsSku":!1})},onUnload(){_.a.clearShowcaseComponents(this.uniqueKey||"")}}),F=a("umDW"),K=a("Sd3C"),M=a("J8k1"),q=a("f9/1"),B=a("lRMv"),W=a("sbwY"),V=a("zMoS"),z=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},J={weapp2wap:function(e){return e},wap2weapp:function(e){var t=e.data[1];return z({},e,{type:1,templateId:3,data:[[].concat(t)]})}},Q=83,X=85,$=91,ee=1513,te=88,ae=106,se=[4,5,7,8,9,14,16,17,85,91,106],ie="homepage",oe="micropage",{wap2weapp:he}=J,re=getApp();function ne(e){this.__hideTabBar=e;try{e?this.setYZData({youzanAppHideTabbar:!0}):this.setYZData({youzanAppHideTabbar:!1})}catch(e){}}function de(e,t){return e&&"object"==typeof e?e.type&&"config"===e.type&&e.template&&"take_away"===e.template||+t===$:(Object(w.a)("页面配置不存在，请重新关联该页面"),!1)}function le(e){var t=this.__showcaseOriginDataStr||"";try{if(t!==JSON.stringify({title:e.title,templateId:e.templateId,components:e.data,offlineId:re.getOfflineId()}))return!0}catch(e){return!0}return!1}function ce(e){try{this.__showcaseOriginDataStr=JSON.stringify({title:e.title,templateId:e.templateId,components:e.data,offlineId:re.getOfflineId()})}catch(e){}}function ge(e,t){void 0===t&&(t={});var{withoutSuffix:a=!1}=t,s=re.getShopConfigDataSync(),{feature_title:i,page_title_suffix:o,is_page_title_suffixed:h}=s,r=re.getShopInfoSync().base.shop_name||"",n=e;return 1==+i&&r&&(n=r),!a&&1==+h&&o&&(n+=" - "+o),n}function pe(e){void 0===e&&(e={});var t,{cb:a=()=>{},resolve:s,isRefresh:i}=e,{response:o,needRefresh:h=!1}=e,r=function(e){return-1===se.indexOf(e)}(o.templateId),n=function(e){var t=Object(V.a)(e,"data.0",{}),{templateId:a}=e;return de(t,a)||a===X}(o),d=n===this.previousTemplateInPackage;this.previousTemplateInPackage=n,wx.hideLoading(),t=this.data.isHomePage?ie:oe;var l=o.featureId||o.id,{templateId:c}=o;if(!le.call(this,o))return this.trigger("feature:notRefresh"),this.__isNewFeatureData||(this.__isNewFeatureData=!0,this.fetchShareSetting(t,l)),a&&a(!0),void s();ce.call(this,o),this.__isNewFeatureData=!0,(o.fromCache||h)&&(setTimeout(()=>{this.__needEnterShop=!1,wx.startPullDownRefresh()},500),this.__isNewFeatureData=!1),this.__isNewFeatureData&&this.fetchShareSetting(t,l),re.globalData.featurePageConfig={alias:o.alias||o.homepageAlias||o.idAlias,title:o.title,featureAlias:o.featureAlias},this.__featureTitle=Object(V.a)(o||{},"data.0.title",""),this.updatePageTitle(),de.call(this,o.data[0],c)?(o=he(o),ne.call(this,!0)):c===Q?(o.type=4,ne.call(this,!1)):c===X?(o.type=5,ne.call(this,!0)):c===te||c===ae?(o.type=6,ne.call(this,!0)):(this.data.alias||void 0===o.type)&&(o.type=3,ne.call(this,!1));var g=d,p={kdtId:o.kdtId};this.showShowcaseComponents(o.data,o.type,i,o.fromCache,g,void 0,p),this.setYZData({fetching:!1,featureId:l,templateId:c,showFloatingNav:r,"theme.extra.featureId":l,"theme.extra.templateId":c,"theme.extra.isHomePage":this.data.isHomePage,isRetailShelfTemplate:c===ee},()=>{this.trigger("feature:loaded",{pageId:this.data.featureId,title:o.title,logParams:{template_id:c,is_home:Number(this.data.isHomePage)},templateInPackage:n})}),a&&a(d),s()}var ue=getApp();function me(e,t,a){var{resolve:i=()=>{},reject:o=()=>{}}=t,{cb:h=()=>{},isRefresh:r=!1}=a,n={api:"weapp.wsc.feature/1.0.0/get",query:{id:e}};ue.logger.appError({name:"旧版微页面",message:"旧版微页面",alert:"warn",detail:{data:e,global:ue.globalData}}),ue.carmen(Object(s.a)({},n,{success:e=>{pe.call(this,{response:e,cb:h,resolve:i,isRefresh:r})},fail:e=>{wx.hideLoading(),60501===e.code?(Object(w.a)("小程序和有赞店铺信息不匹配"),ue.storage.remove("app:token")):Object(w.a)("获取信息失败"),o()},complete:()=>{r&&wx.stopPullDownRefresh()}}))}var _e,fe,Te=a("gc3r"),ve=getApp(),{state:Se}=W.a,we=Object(r.a)(),Ie=Object(n.b)(),be=(_e="2.1.3",g(l)<g(_e)&&!0!==ve.storage.get("showWxUpgradeTip")),ye=!1,De={data:{id:0,alias:"",themeClass:ve.themeClass,fetching:!0,type:"default",isRetailShelfTemplate:!1,banner:{logo:"",title:""},tags:{list:[],selectedId:0,scroll:!1,choosedNum:[]},pageBgColor:"",goods:{},systemInfo:{},scrollIntoView:"",scrollTop:0,success:!0,showSelfFetchPopup:!0,visitGift:{},youzanAppHideTabbar:!1,buyerAddress:"",asyncShowcaseComponents:[],showFeatureVisitGift:!1,showWxUpgradeTip:be,showLotteryCode:!1,share:{title:"",imageUrl:""},salesman:{},pageTitle:"",shareTag:"",navigationbarConfigData:{},homepageGray:!1}},Ce={__featureTitle:"",__featureFirstLoad:!0,__hideTabBar:!1,__isNewFeatureData:!0,__needUpdateHomepage:!1,__needEnterShop:!0,onLoad(e){var{scene:t}=wx.getLaunchOptionsSync();if(1154===t)return this.isFromTimeline=!0,void this.setYZData({isFromTimeline:!0,alias:e.alias,kdtId:e.kdt_id});Object(q.checkReLaunchShopSelect)(),Te.a.call(this,{sst:1,scene:"feature_page"}),this.options=e,this.__fetchPromise=new Promise(()=>{});var a=this.route;if("packages/home/tab/one"==a||"packages/home/tab/two"==a||"packages/home/tab/three"==a||"pages/home/tab/one"==a||"pages/home/tab/two"==a||"pages/home/tab/three"==a){var{list:s=[]}=ve.getNavConfig();s.length?this.processNavFeature(s):ve.getNavConfigSync().then(e=>{var{list:t=[]}=e||{};this.processNavFeature(t)})}else e.id||e.alias?this.setYZData({isHomePage:!1,id:e.id||0,alias:e.alias||"",title:e.title||"",showLotteryCode:!!e.codeAlias}):this.setYZData({isHomePage:!0});this.setYZData({systemInfo:Ie}),u.a.off("feature:first_screen_cover"),u.a.once("feature:first_screen_cover",()=>{}),fe=this.offlineChangeCallBack,this.off("app:offlineId:change",fe),this.on("app:offlineId:change",fe),this.data.isHomePage&&(this.off("app:chainstore:kdtid:update",this.handleKdtIdChange),this.on("app:chainstore:kdtid:update",this.handleKdtIdChange,this)),this.on("component:sku:cart",e=>{"add"==e.type&&Object(w.a)("添加购物车成功")}),e.shareTag&&this.setYZData({shareTag:e.shareTag})},processNavFeature(e){var t={isHomePage:!0};e.some((e,a)=>{var{page_path:s,id:i,alias:o}=e;return(this.route===s||this.route===s.replace(/^pages(-|\/)/,"packages/"))&&(this.tabbarIndex=a,(i>0||o)&&(t={isHomePage:!1,isTabPage:!0,id:i,alias:o}),!0)}),this.setYZData(t)},getHomePage(){return ve.globalData.isRetailApp?ve.getShopInfo().then(e=>{var{chainStoreInfo:t}=e;if(!t.isRootShop)if(t.isMultiOnlineShop){if(!t.isOnline)return wx.reLaunch({url:"/packages/shop-select/chain-store/shopselect/index?dbKey=location"})}else ve.updateKdtId(t.rootKdtId,!1,{mark:"912"});return this.fetchHomepage()}):this.fetchHomepage()},onShow(){this.isFromTimeline||(ve.getAppId()||wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"}),this.__featureFirstLoad?this.__fetchPromise=this.getHomePage().then(()=>{this.updatePageTitle()}):this.updatePageTitle(),this.setYZData({buyerAddress:ve.getUserInfoSync("poi.title")||""}),this.__hideTabBar&&this.setYZData({youzanAppHideTabbar:!0}),this.__needUpdateHomepage&&(this.__needUpdateHomepage=!1,this.updateHomepage()))},onReady(){this.__featureFirstLoad=!1,this.updatePageTitle(),setTimeout(()=>{this.setYZData({showFeatureVisitGift:!0})},2e3)},onUnload(){this.off("app:chainstore:kdtid:update",this.handleKdtIdChange)},onPullDownRefresh(e){this.__fetchPromise=this.fetchHomepage(!0,"function"==typeof e?e:""),this.trigger("home:refresh")},handleSalesmanSetShare(e){var{shareData:t}=e.detail;this.setYZData({salesman:t})},onMessage(e){var t=e.detail.data.filter(e=>"ZNB.share"===e.type);t.length&&(this.webviewShareConfig=t.pop().config)},onShareAppMessage(e){if(this.webviewShareConfig)return this.webviewShareConfig;var{from:t,target:a={}}=e||{},{dataset:o={}}=a,{punch:h,shareTag:r}=o;if("button"===t&&h)return{title:"邀请你参与"+e.target.dataset.title,path:"/packages/new-punch/introduction/index?alias="+e.target.dataset.alias,imageUrl:"https://img01.yzcdn.cn/punch/image/share@2x.png"};var{title:n,imageUrl:d}=this.data.share,l=this.route,c=[],g=Object(s.a)({},this.options||{},B.i);this.data.isTabPage&&this.data.alias&&(g.alias=this.data.alias),Object(i.a)(g,(e,t)=>{c.push(t+"="+e)});var p={title:n||ge(this.__featureTitle,{withoutSuffix:!0}),imageUrl:d};return"button"===t&&r&&c.push("shareTag="+r),p.path=l+"?"+c.join("&"),p},onShareTimeline(){var e=[],t=this.options||{},a=Object(s.a)({kdt_id:ve.getKdtId(),alias:this.data.alias},B.i,t);return Object(i.a)(a,(t,a)=>{e.push(a+"="+t)}),{query:""+e.join("&")}},handleKdtIdChange(){if(this.__pageKdtId!==ve.getKdtId()){var e=getCurrentPages()||[],{route:t}=e[e.length-1]||{};this.route===t?this.updateHomepage():this.__needUpdateHomepage=!0}},updateHomepage(){this.__fetchPromise=this.fetchHomepage(!0)},updateNavigationConfig(){var e=this.navigationbarConfigData;try{(e=(JSON.parse(this.__showcaseOriginDataStr).components||[]).find(e=>"navigationbar_config"===e.type))&&this.setYZData({navigationbarConfigData:e})}catch(e){}},updatePageTitle(){Promise.all([ve.getShopConfigData(),this.__fetchPromise]).then(()=>{var e=ge(this.__featureTitle);this.updateNavigationConfig(),this.setYZData({pageTitle:e}),wx.setNavigationBarTitle({title:e})}).catch(e=>{})},closeVisitGift(){this.setYZData({"visitGift.show":!1})}},ke={getAliasPromise(e){var{alias:t,targetKdtId:a}=e;return ve.request({path:"/wscshop/api/showcase-retail/getRetailSubShopFeatureInfo.json",data:{source_alias:t,target_kdt_id:a}}).then(e=>e.alias).catch(()=>t)},autoEnterShopFunc(e){return this.__needEnterShop?Object(B.g)(e):(this.__needEnterShop=!0,Promise.resolve())},requestFeature(e){var{resolve:t,reject:a,cb:i,isRefresh:o}=e;if(!this.__isRequesting){this.__isRequesting=!0;var{alias:h}=this.data;/(packages|pages)\/home\/tab\//.test(this.route)&&!h&&(h=this.options.alias);var r={},n=Object(s.a)({show_ad:!0,check_multistore:!0,async_components:"goods,ump_limitdiscount",adaptor_components:M.a.join(","),weapp_route:this.route,support_platform_coupon:1},this.options.fromTee?{}:{check_tee_stage:0,check_ext_stage:16,check_ext_shelf:1,weapp_route:this.route},{close_chainstore_webview_limit:!0}),{isHomePage:d}=this.data;if(h||d||!this.data.id){var l=v.a.add("/"+this.route,this.options);this.autoEnterShopFunc(Object(s.a)({},this.options,{redirectUrl:l})).then(e=>{Object(B.h)(),e&&(n.kdt_id=ve.getKdtId(),n.support_feature_enter_shop=1),r=h?{path:"/wscshop/weapp/feature_detail.json",data:Object(s.a)({},n,{alias:h,check_chainstore:!0})}:{path:"/wscshop/weapp/homepage_detail.json",data:Object(s.a)({},n,{platform:2})};var l=o,c=ve.globalData.fetchedShop||o,g=!1;o||(g=!0);var p=ve.getKdtId();ve.request(Object(s.a)({},r,{config:{skipToken:g,cache:!0,priority:"high",forceRefreshCache:l,skipShopInfo:!c}})).then(e=>{var{alias:a="",title:h="",isLock:r=0,featureAlias:n,videoNumberId:l,isWebviewFeature:c=!1,kdtId:g=0,shopConfig:m={}}=e;if(1===r)return wx.redirectTo({url:"/packages/common/lock/index"});this.setYZData({homepageGray:!(null==m||!m.openHomeGray)}),ve.globalData.featurePageConfig={alias:a,title:h,featureAlias:n};var _=e;if(!_.data&&(_.data=_.components,delete _.components,_.data&&91===_.templateId||17===_.templateId)){var f=_.data[1]&&_.data[1].sub_entry;"tpl_new_take_away"===_.data[1].type&&(f[0].show_sold_num=_.data[1].showSoldNum),_.data[1]=f}if(o&&wx.stopPullDownRefresh(),l&&this.getVideoNumberInfo(l),c){var T=this.options||{},S=d||this.data.isTabPage,w=d&&n||a,I="/wscshop/feature/"+w,{isChainStore:b}=ve.getShopInfoSync().chainStoreInfo||{},y=b?{alias:w}:{},D=Object(s.a)({},T,y,{kdt_id:p},ve.globalData.isRetailApp?{is_retail_app:1}:{},S?{has_weapp_tabbar:1,weapp_tabbar_index:this.tabbarIndex||0}:{},d?{homepageWebview:1}:{},{oid:Se.shop.offlineId}),C=v.a.add(I,D);this.setYZData({isWebviewFeature:c,webviewFeatureUrl:C}),wx.hideLoading()}pe.call(this,{response:_,cb:i,resolve:t,isRefresh:o,needRefresh:!1}),this.__pageKdtId=g,this.__isRequesting=!1,g&&ve.updateKdtId(g,!1,{mark:913}),this.updatePageTitle(),ye=!0,u.a.trigger("FeatureAliasLoaded",a)}).catch(e=>{if(wx.hideLoading(),"multistore need user info"!==e.code){if("chainstore need select shop"===e.code)return+p!=+ve.getKdtId()?void wx.startPullDownRefresh():void ve.once("app:chainstore:kdtid:update",()=>{wx.startPullDownRefresh()});if("chainstore need enter homepage"!==e.code&&"chainstore check relation fail"!==e.code){if(e&&302===e.code){this.__isRequesting=!1,ye=!0;var{res:{data:t}}=e,{location:s=""}=t||{};if(s&&/^(\/?)pages|packages/.test(s))return"/"!==s.slice(0,1)&&(s="/"+s),s=v.a.add(s,this.options),wx.redirectTo({url:s})}ye=!0,ve.logger.appError({name:"微页面请求失败",message:"微页面请求失败",alert:"warn",detail:{global:ve.globalData,data:this.data,res:e}}),o&&wx.stopPullDownRefresh(),60501===e.code?(Object(w.a)("小程序和有赞店铺信息不匹配"),ve.storage.remove("app:token")):wx.showModal({title:"获取信息失败",content:"是否重新加载页面",success:e=>{e.confirm&&wx.reLaunch({url:"/"+this.route})}}),a()}else Object(F.a)("/wscshop/common/error/not-exist",{title:"页面创建中/不存在",method:"redirectTo",query:{kdt_id:ve.getKdtId(),type:"feature",redirect_url:Object(K.c)({withSlash:!0,withQuery:!0})}})}else wx.startPullDownRefresh()})})}else me.call(this,this.data.id,{resolve:t,reject:a},{cb:i,isRefresh:o}),ye=!0}},getVideoNumberInfo(e){wx.getChannelsLiveInfo&&wx.getChannelsLiveInfo({finderUserName:e,success:e=>{wx.setStorageSync("channelsLiveInfo",JSON.stringify(e))},fail:e=>{}})},fetchHomepage(e,t){var a=this;return void 0===t&&(t=()=>{}),new Promise((s,i)=>{if(!ve.getAppId())return i();e||wx.showLoading({title:"加载中"}),!this.___beforeFetchHomepageTiggered&&this.triggerAsync?this.triggerAsync("beforeFetchHomepage",{alias:this.data.alias}).then(function(o){void 0===o&&(o=[]),a.___beforeFetchHomepageTiggered=!0,o&&o[0]&&o[0].stop?(u.a.on("home:fetchedSpecAlias",e=>{var{alias:t}=e||{};a.setYZData({alias:t}),a.updateHomepage()}),i()):a.requestFeature({resolve:s,reject:i,cb:t,isRefresh:e})}):this.requestFeature({resolve:s,reject:i,cb:t,isRefresh:e})})},fetchShareSetting(e,t){var a=this;ve.request({path:"/wscshop/showcase/share/setting.json",data:{kdtId:ve.getKdtId(),pageType:e,pageId:t}}).then(function(e){void 0===e&&(e={});var{shareTitle:t="",bannerImageUrl:s=""}=e,i=/android/i.test(Ie.system)?Object(h.a)(s,"!730x0.jpg").replace(/gif$/,"jpg"):s;t&&a.setYZData({share:{title:t,imageUrl:i}})}).catch(e=>{})},offlineChangeCallBack(e,t){if(ye&&!(t&&t.wxExparserNodeId&&this.__wxExparserNodeId__!==t.wxExparserNodeId||t&&t.forbidJump)){var{delta:a=1}=t;this.onPullDownRefresh(t=>{var s=getCurrentPages()||[],{route:i}=s[s.length-1-a]||{};/((packages|pages)\/home\/(dashboard|feature|tab))|packages\/showcase-template/.test(i)&&(t||T.a.switchTab({url:"/packages/home/dashboard/index"})),e&&"function"==typeof e&&e(!0)})}}};t.a=we({},De,o.a,ke,Ce,Z,{})},UMxI:function(e,t,a){var s=a("oE0F"),i=a("GFa9");t.a={fetchcategoryThemeDataSuccess(e){this.setYZData({curComponents:e,showFloatingNav:!0})},onNavigate(e){var{detail:t}=e;Object(s.a)(t,!0)},onContactBack:i.a.contactBack}},"a9+m":function(e,t,a){var s=a("a1Mm"),i=a("zMoS"),o=getApp();t.a={fetchDefaultThemeDataSuccess(e,t){e[0]&&"config"===e[0].type&&e[0].is_global_setting&&e.shift();var a=e[0]||{};"config"!==a.type&&(a=e.reduce((e,t)=>Object.assign(e,t),{}));var s={logo:a.logo||o.getShopInfoSync().base.logo},h={list:a.tags||[],scroll:(a.tags||[]).length>3,height:45},r=Object(i.a)(this.data,"tags.selectedId",""),n=h.list.find(e=>e.id==r);h.selectedId=n?n.id:(h.list[0]||{}).id,t?(this.setYZData({banner:s,tags:h}),this.fetchDefaultThemeGoods(!0)):(this.setYZData({banner:s,tags:h,goods:{}}),this.fetchDefaultThemeGoods())},fetchDefaultThemeGoods(e){var t=this.data.goods,a=this.data.tags.selectedId;e&&(t={}),t[a]||(t[a]={list:e&&(this.data.goods[a]||{}).list||[],p:0,loading:!1,nomore:!1,nodata:!1});var i=t[a];i.nomore||i.nodata||(i.loading=!0,this.setYZData({goods:t}),this.fetchGoodsByTagAlias(this.getDefaultThemeTagByTagId(a).alias,++i.p,{success:t=>{var o=t.items||[];o.forEach(e=>{e.pic_url=Object(s.a)(e.pic_url,"!300x300.jpg")}),i.list=e?o:i.list.concat(o||[]),0===o.length&&1===i.p?i.nodata=!0:o.length<20&&(i.nomore=!0),this.setYZData({["goods."+a]:i})},fail:e=>{5e4===e.code&&this.setYZData({["goods."+a+".nodata"]:!0})},complete:()=>{this.setYZData({["goods."+a+".loading"]:!1})}}))},getDefaultThemeTagByTagId(e){return(this.data.tags.list||[]).find(t=>t.id==e)||{}},handleDefaultThemeScroll(e){var t=e.detail.scrollTop,a=Math.floor(345*o.getSystemInfoSync().windowWidth/750);this.setYZData({fixedGoodsTag:a<=t}),this.data.scrollTop=t},handleDefaultThemeScrollToUpper(){this.setYZData({fixedGoodsTag:!1})},handleDefaultThemeScrollToLower(){var e=this.data.goods[this.data.tags.selectedId];e.loading||e.nomore||e.nodata||this.fetchDefaultThemeGoods()},onTabChange(e){var t=e.detail.index,a=this.data,s=a.tags.list[t].id,i=a.goods[s];this.setYZData({"tags.selectedId":s});var h=Math.floor(345*o.getSystemInfoSync().windowWidth/750);a.scrollTop>h&&(this.setYZData({scrollIntoView:"tags"}),setTimeout(()=>{this.setYZData({scrollIntoView:""})},100)),i||this.fetchDefaultThemeGoods()}}},kXxN:function(e,t,a){var s=a("a1Mm"),i=a("yUfZ"),o=a("hIZB"),h=a("QLod");t.a={fetchRibecaThemeDataSuccess(e){e[0]&&"config"===e[0].type&&e[0].is_global_setting&&e.shift();var t=e[0],{menuList:a,imageAdList:o,showMemberCenter:r,showContactCustomerService:n,menuIcon:d,shopCartIcon:l,showShopCart:c,showMenu:g}=t;o.forEach(e=>{e.image_url=Object(s.a)(e.image_url,"!750x0.jpg")});var p=[];a.forEach(e=>{var{url:t}=Object(i.a)(e.link_type,e);t&&p.push(e)}),0===(a=p).length&&(g=0);var u=Object(h.e)()+16;this.setYZData({"theme.ribecaCustom.menuList":a,"theme.ribecaCustom.imageAdList":o,"theme.ribecaCustom.showMemberCenter":r,"theme.ribecaCustom.showContactCustomerService":n,"theme.ribecaCustom.menuIcon":d,"theme.ribecaCustom.menuIconTop":u,"theme.ribecaCustom.shopCartIcon":l,"theme.ribecaCustom.showShopCart":c,"theme.ribecaCustom.showMenu":g,type:"ribecaCustom"})},ribecaToggleMenuList(){var e=!this.data.theme.ribecaCustom.showMenuList;this.setYZData({"theme.ribecaCustom.showMenuList":e})},ribecaGotoCart(){Object(o.a)("cart",{})}}},"qz+5":function(e,t,a){var s=a("Fcif"),i=a("Ix7h"),o=a("zMoS"),h=a("RY8z"),r=0,n=7,d=a("a1Mm"),l=a("EA6O"),c=getApp(),g=c.request,p=c.globalData.isRetailApp?n:r;var u=getApp(),m={showToast(){var e={};e=1===arguments.length&&"object"==typeof(arguments.length<=0?void 0:arguments[0])?arguments.length<=0?void 0:arguments[0]:{title:arguments.length<=0?void 0:arguments[0],icon:arguments.length<=1?void 0:arguments[1],duration:arguments.length<=2?void 0:arguments[2]},wx.showToast({title:null==e.title?"加载中":e.title,icon:null==e.icon?"none":e.icon,duration:null==e.duration?3e3:e.duration})},hideToast(){wx.hideToast()},hideLoading(){wx.hideToast()},showLoading(e){this.showToast(Object(s.a)({icon:"loading",duration:1e5},e))},initShopInfo(e){var{shop:t,config:a}=e,s=a[0],i=(s.meet_reduce&&s.meet_reduce.reward_detail||{}).content||[],o="";if(i.length>0){o="在线支付";var h=[];i.forEach(e=>{e.forEach(e=>{h.push(e.title)})}),o+=h.join("，")}var{team_logo:r,team_name:n,shop_style:l,show_homepage_url:c,show_record_url:g,show_sold_num:p}=s,u={logo:Object(d.a)(t.image||r,"!730x0.jpg"),title:t.name||t.shop_name||n||"",preference:o,shopStyle:l||"center",showHomepageUrl:c,showRecordUrl:g,showSoldNum:p},m=a[1]||{};u.notice=m.content||"",this.INIT_SHOP_INFO({banner:u});var _=a[3]&&a[3].coupons||[];this.initCoupons(_)},initCoupons(e){var t,a=e.map(e=>e.id);a.length&&(t={ids:a.join(","),pageNo:1,pageSize:10},g({path:"/wscshop/ump/coupon/couponList.json",data:t})).then(e=>{this.INIT_COUPONS({coupons:e})})},initTagAlias(e){var{config:t}=e,a=t[2].sub_entry||[];(a=a.filter(e=>e.alias&&e.title)).forEach((e,t)=>{e.choosedNum=0,e.alias="tag-"+e.alias,e.active=0===t}),u.globalData.takeaway=Object(s.a)({},u.globalData.takeaway,{tagList:a}),this.INIT_TAG_ALIAS({tagList:a})},initGoodsId(){var e,{tagIds:t}=this.data;(e={tagIds:["discount",...t]},g({path:"/wscshop/showcase/takeout/getGoodsId.json",method:"POST",data:Object(s.a)({},e,{shopType:p})})).then(e=>{e.discount.length&&this.ADD_UMP_TAG({tag:{alias:"discount",id:"discount",title:"优惠",choosedNumber:0}}),this.UPDATE_FETCH_STATUS(),this.UPDATE_ACTIVE_TAG("umpTag"),this.INIT_GOODS_IDS({ids:e}),this.UPDATE_FETCH_STATUS()})},initStartFee(){g({path:"v2/showcase/tplStartFee/startfee.json",query:{offline_id:c.getOfflineId()||0}}).then(e=>{this.INIT_STARTFEE({startfee:e.value})})},getGoodsInfo(e){var t;(t={goodsIds:e},g({path:"/wscshop/showcase/takeout/getGoodsById.json",method:"POST",data:Object(s.a)({},t,{shopType:p})})).then(e=>{Object.keys(e).forEach(t=>{e[t]=Object(l.a)(e[t])}),this.UPDATE_GOODS_INFO(e)})},updateCurrentActiveGoods(e){var{goods:t,tagId:a,showPreview:s}=e;this.UPDATE_CURRENT_ACTIVE_GOODS({goods:t,tagId:a}),s&&this.UPDATE_PREVIEW_GOODS(!0)},updateSkuData(e){var{alias:t,num:a}=e,{currentActiveGoods:s}=this.data,{sku:i}=s,o=i.noneSku&&(!i.messages||!i.messages.length);s.noneSku=i.noneSku,s.stockNum=i.stockNum,o?(s.num=a,s.skuId="empty",this.UPDATE_CURRENT_ACTIVE_GOODS({goods:s}),this.UPDATE_GOODS_TO_CART({alias:t,skuId:"empty",num:a})):(this.UPDATE_CURRENT_ACTIVE_GOODS({goods:s}),this.UPDATE_SHOW_SKU_STATUS(!0)),o&&this.UPDATE_CHOOSED_GOODS({alias:t})},multiSkuGoodsToCart(e){var{skuId:t,num:a}=e,{currentActiveGoods:i}=this.data,o=i.alias;i=Object(s.a)({},i,e),this.UPDATE_CURRENT_ACTIVE_GOODS({goods:i}),this.UPDATE_GOODS_TO_CART({alias:o,skuId:t,num:a,hasSku:!0}),this.UPDATE_CHOOSED_GOODS({alias:o,skuId:t}),this.UPDATE_SHOW_SKU_STATUS(!1)},takeCoupon(e){var t;(t={groupId:e.id},g({path:"/wscshop/ump/coupon/fetchCoupon.json",method:"POST",data:t})).then(()=>{this.showToast("领取成功")}).catch(e=>{this.showToast(e.msg)})}},_={INIT_SHOP_INFO(e){this.setYZData({banner:e.banner})},INIT_COUPONS(e){this.setYZData({coupons:e.coupons})},INIT_TAG_ALIAS(e){this.setYZData({tagList:e.tagList}),this.tagIdsGetter()},INIT_UPDATE_DATE(){this.setYZData({banner:{},tagList:[],tagIds:[],goodsIdsMap:{},goodsInfo:{},activeTag:{},isFetching:!0,startfee:"",coupons:[]})},INIT_GOODS_IDS(e){this.setYZData({goodsIdsMap:e.ids})},INIT_STARTFEE(e){this.setYZData({startfee:e.startfee})},ADD_UMP_TAG(e){var{tagList:t}=this.data;t.unshift(e.tag),this.setYZData({tagList:t})},UPDATE_GOODS_INFO(e){this.setYZData({goodsInfo:Object(s.a)({},this.data.goodsInfo,e)})},UPDATE_FETCH_STATUS(){this.setYZData({isFetching:!1})},UPDATE_ACTIVE_TAG(e){var{tagList:t}=this.data,a=e;t.forEach(e=>{e.alias===a?e.active=!0:e.active=!1}),this.setYZData({tagList:t}),this.activeTagGetter()},UPDATE_IS_TOUCH_GOODS_LIST(e){this.setYZData({isTouchGoodsList:e})},UPDATE_IS_UP_SCROLL(e){this.setYZData({isUpScroll:e})},UPDATE_SHOW_CART_STATUS(e){this.setYZData({showCart:e})},UPDATE_CURRENT_ACTIVE_GOODS(e){this.setYZData({currentActiveGoods:e.goods}),void 0!==e.tagId&&(this.data.currentActiveGoods.tagId=e.tagId,this.setYZData({currentActiveGoods:this.data.currentActiveGoods}))},UPDATE_PREVIEW_GOODS(e){this.setYZData({showGoodsPreview:e})},UPDATE_SHOW_SKU_STATUS(e){this.setYZData({showTakeAwaySku:e})},UPDATE_GOODS_TO_CART(e){var{cartGoods:t,currentActiveGoods:a,tagList:s}=this.data,{skuId:i,alias:o,num:h,hasSku:r}=e,n=0,d=JSON.parse(JSON.stringify(t)),l=s,c=d.findIndex(e=>e.skuId===i&&e.alias===o);if(-1!==c){if(n=h,r){var g;d[c].num+=h,n=h;for(var p=d[c].sku.list,u=0;u<p.length;u++)i===p[u].id&&(g=p[u].stockNum);if(d[c].num>g)return this.showToast("库存不足")}else n=h-d[c].num,d[c].num=h;}else n=a.num,d.push(JSON.parse(JSON.stringify(a)));l.forEach(e=>{+e.id===a.tagId&&(e.choosedNum+=n)}),this.setYZData({cartGoods:d,tagList:l})},UPDATE_CHOOSED_GOODS(e){var{alias:t,skuId:a,isCart:s}=e,{currentActiveGoods:i,cartGoods:o}=this.data,h=this.data.choosedGoods[t];if(s)h.num=o.reduce((e,a)=>a.alias===t?e+a.num:e,0);else if(h&&!h.noneSku){for(var r,n=o.find(e=>e.skuId===a&&e.alias===t),d=n.sku.list,l=0;l<d.length;l++)a===d[l].id&&(r=d[l].stock_num);if(n.num===r)return;h=Object.assign({},i,{num:h.num+i.num})}else h=i;this.setYZData({choosedGoods:Object.assign({},this.data.choosedGoods,{[t]:JSON.parse(JSON.stringify(h))})}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()},CLEAR_CART_GOODS(){var{choosedGoods:e,tagList:t}=this.data;Object.keys(e).forEach(t=>{e[t].num=0}),t.forEach(e=>e.choosedNum=0),this.setYZData({cartGoods:[],showCart:!1,choosedGoods:e,tagList:t}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()},UPDATE_SHOW_UMP_DIALOG(e){this.setYZData({showUmpDialog:e})},MERGE_GOODS_TO_CART(e){for(var{goodsList:t}=e,{cartGoods:a}=this.data,s=function(e){var s=a.findIndex(a=>a.skuId===t[e].skuId&&a.alias===t[e].alias);-1!==s?a[s].num+=t[e].num:a.push(t[e])},i=0;i<t.length;i++)s(i);this.setYZData({cartGoods:a}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()}},f={tagIdsGetter(){var{tagList:e}=this.data,t=e.map(e=>String(e.id))||[];this.setYZData({tagIds:t})},activeTagGetter(){var{tagList:e}=this.data;this.setYZData({activeTag:e.find(e=>!0===e.active)})},allChoosedNumGetter(){var{cartGoods:e}=this.data,t=e.reduce((e,t)=>e+t.num,0);this.setYZData({allChoosedNum:t})},allChoosedPriceGetter(){var{cartGoods:e}=this.data,t=e.reduce((e,t)=>e+t.price*t.num,0);this.setYZData({allChoosedPrice:t})}},T=getApp(),v=[];t.a=Object(s.a)({data:{banner:{},tagList:[],tagIds:[],goodsIdsMap:{},goodsInfo:{},activeTag:{},isFetching:!0,startfee:"",currentActiveGoods:{},currentActiveSku:{},cartGoods:[],allChoosedNum:0,allChoosedPrice:0,choosedGoods:{},isTouchGoodsList:!1,isUpScroll:!1,showGoodsPreview:!1,showCart:!1,showTakeAwaySku:!1,showUmpDialog:!1,coupons:[],dbid:"",share:{title:"",imageUrl:""}},_takeAwayThrottle:null,onShow(){T.globalData.takeaway&&T.globalData.takeaway.needMerge&&(this.MERGE_GOODS_TO_CART({goodsList:T.globalData.takeaway.cartGoods}),T.globalData.takeaway.needMerge=!1)},onHide(){T.globalData.takeaway=Object(s.a)({},T.globalData.takeaway,{cartGoods:this.data.cartGoods})},fetchTakeAwayThemeDataSuccess(e,t){t&&this.INIT_UPDATE_DATE(),e[0]&&"config"===e[0].type&&e[0].is_global_setting&&e.shift();var a=this.data.CURRENT_GLOBAL_SHOP||{};this.initShopInfo({shop:a,config:e[0]}),this.initTagAlias({config:e[0]}),this.initStartFee(),this.initGoodsId()},takeAwayThemeScrollHandler(e){this._takeAwayThrottle||(this._takeAwayThrottle=Object(i.a)(()=>{this._takeAwayCalcActiveTag()},300)),this._takeAwayCouponScroll(e),this._takeAwayThrottle()},_takeAwayCouponScroll(e){var{coupons:t,isTouchGoodsList:a,isUpScroll:s}=this.data,{detail:i}=e;t.length<=0||(i.deltaY<0&&!s&&i.scrollTop>20?this.UPDATE_IS_UP_SCROLL(!0):i.deltaY>0&&a&&i.scrollTop<=30&&this.UPDATE_IS_UP_SCROLL(!1))},_takeAwayCalcActiveTag(){var{tagList:e,isTouchGoodsList:t}=this.data;t&&wx.createSelectorQuery().selectAll(".takeAway-body__goods--scroll-container").boundingClientRect(t=>{var a=0;t.forEach((e,t)=>{e.top-150<=0&&(a=t)}),this.UPDATE_ACTIVE_TAG(e[a].alias)}).exec()},takeAwayThemeSidebarTapHandler(e){this.headerHeight?wx.pageScrollTo({scrollTop:this.headerHeight}):wx.createSelectorQuery().select(".takeAway-header").boundingClientRect(e=>{this.headerHeight=e.height,wx.pageScrollTo({scrollTop:this.headerHeight})}).exec();var t=e.currentTarget.id;this.UPDATE_IS_TOUCH_GOODS_LIST(!1),this.UPDATE_ACTIVE_TAG(t),this.UPDATE_IS_UP_SCROLL(!0)},takeAwayThemeTouchStartHandler(){this.UPDATE_IS_TOUCH_GOODS_LIST(!0)},takeAwayThemeToggleCartHandler(e){var t=e.detail;this.UPDATE_SHOW_CART_STATUS(t)},takeAwayThemePreviewGoodsHandler(e){var{goods:t,tagId:a}=e.detail;this.updateCurrentActiveGoods({goods:t,tagId:a,showPreview:!0})},takeAwayThemeClosePreviewHandler(){this.UPDATE_PREVIEW_GOODS(!1)},takeAwayThemeGoodsChangeHandler(e){var{goods:t,tagId:a,type:s,value:i}=e.detail;this.updateCurrentActiveGoods({goods:t,tagId:a}),this.updateSkuData({alias:t.alias,type:s,num:i})},takeAwayThemeGoodsOverlimitHandler(e){var{goods:t,tagId:a,type:s}=e.detail,{choosedGoods:i}=this.data;if(this.updateCurrentActiveGoods({goods:t,tagId:a}),"minus"===s&&i[t.alias]&&!1===i[t.alias].noneSku)return this.showToast("多规格商品请到购物车中删除")},takeAwayThemeClearCartHandler(){this.CLEAR_CART_GOODS()},takeAwayThemeCartGoodsChangeHandler(e){var{num:t,alias:a,skuId:s}=e.detail;this.UPDATE_GOODS_TO_CART({num:t,alias:a,skuId:s}),this.UPDATE_CHOOSED_GOODS({alias:a,num:t,isCart:!0})},takeAwayThemeSkuClickHandler(e){var{messages:t,selectedSkuValues:a,selectedNum:s,selectedSkuComb:{id:i,stockNum:h,price:r}}=e.detail,{messages:n=[]}=Object(o.a)(this.data,"currentActiveGoods.sku",{});this.multiSkuGoodsToCart({skuId:i,stockNum:h,price:r,num:s,skuName:a.join(" "),message:Object(l.b)(t,n)})},themeTakeAwayDialogShowHandler(){this.UPDATE_SHOW_UMP_DIALOG(!0)},takeAwayThemeDialogCloseHandler(){this.UPDATE_SHOW_UMP_DIALOG(!1)},takeAwayThemeTakeCouponHandler(e){var{detail:t}=e;this.takeCoupon(t)},themeTakeAwayToSearchPageHandler(){h.a.navigate({url:"/packages/takeaway-search/index?startfee="+this.data.startfee})},takeAwayThemeOrderHanlder(){this.CLEAR_CART_GOODS()},takeAwayThemeSkuCloseHandler(){this.UPDATE_SHOW_SKU_STATUS(!1)},takeAwayThemeGoodsRelativeToViewportHandler(e){var{detail:t}=e,{id:a}=t;v.push(a),v.length>=5?(this.getGoodsInfo(v),v=[]):setTimeout(()=>{v.length>0&&(this.getGoodsInfo(v),v=[])},500)}},m,_,f)}}; 
 			}); 
		__wxRoute = 'packages/showcase-template/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/@vant/weapp/dist/tag/index.js';	define("packages/showcase-template/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/showcase-template/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/showcase-template/components/showcase/components/input-number/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/components/showcase/components/input-number/index.js';	define("packages/showcase-template/components/showcase/components/input-number/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EEvd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EEvd:function(e,a,u){u.r(a);var t=u("rqVN");Object(t.b)({properties:{step:{type:Number,value:1},min:{type:Number,value:1},max:{type:Number,value:Number.MAX_VALUE},value:{type:Number,value:1},isValueShow:{type:Boolean,value:!0},isAddShow:{type:Boolean,value:!0},isMinusShow:{type:Boolean,value:!0},disabled:{type:Boolean,value:!1}},methods:{handleNumChange(e,a){var{step:u,min:t,max:s}=this.data,i=this.data.value;"minus"===a?i-=u:"plus"===a&&(i+=u),i<t||i>s?this.triggerEvent("overlimit",{value:i,type:a}):this.triggerEvent("change",{value:i,type:a})},minusNum(e){this.handleNumChange(e,"minus")},addNum(e){this.data.disabled||this.handleNumChange(e,"plus")}}})}})); 
 			}); 	require("packages/showcase-template/components/showcase/components/input-number/index.js");
 		__wxRoute = 'packages/showcase-template/components/showcase/takeaway-bottom/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/components/showcase/takeaway-bottom/index.js';	define("packages/showcase-template/components/showcase/takeaway-bottom/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5LlC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5LlC":function(e,t,a){a.r(t);var s=a("Fcif"),i=a("rqVN"),r=a("jA1y"),o=a("zMoS"),d=getApp();Object(i.b)({properties:{alias:String,startFee:{type:Number,value:0},allChoosedNum:{type:Number,value:0},allChoosedPrice:{type:Number,value:0},takeoutCartData:{type:Array,value:[]}},externalClasses:["iphonex-class"],methods:{showTakeoutCartAction(){var e=this.data.takeoutCartData.some(e=>e.num>0);this.data.takeoutCartData.length&&e&&this.triggerEvent("toggleCart",!0)},goToPay(){var e=[];this.data.takeoutCartData.forEach(t=>{if(t.num>0){var a="empty"===t.skuId?t.sku.collectionId:t.skuId;e.push({activityAlias:"",activityId:0,activityType:0,message:t.message,num:t.num,price:t.price,skuId:a,goodsId:t.id,kdtId:d.getKdtId(),bizTracePointExt:""})}});var t=this.generateBuyOrderData(e);this.postBookKey(t).then(e=>{var{bookKey:t}=e;wx.navigateTo({url:"/packages/order/index?orderFrom=cart&bookKey="+t})}).catch(e=>{"string"==typeof e?wx.showToast({icon:"none",title:e}):wx.showToast({icon:"none",title:e.message})})},postBookKey(e,t){void 0===t&&(t="POST");return Object(r.c)({path:"/wsctrade/order/book.json",data:e,method:t,config:{}})},generateBuyOrderData(e){var t={canyinChannel:1,canyinIds:[]},a=[],i=[],r=[],n=[{kdtId:d.getKdtId(),storeId:d.getOfflineId()||0}];return e.forEach(e=>{var n="empty"===e.skuId?e.sku.collectionId:e.skuId,c={kdtId:d.getKdtId(),goodsId:e.goodsId,skuId:n,propertyIds:e.propertyIds||[],activityId:e.activityId||0,activityType:+e.activityType||0},u=Object(o.a)(e,"bizExtension.cartBizMark.tpps"),p=Object(s.a)({},c,{storeId:e.storeId||0,price:e.payPrice||0,num:e.num,itemMessage:JSON.stringify(e.message||{}),extensions:{tpps:u},isSevenDayUnconditionalReturn:e.isSevenDayUnconditionalReturn||!1});e.deliverTime&&(p.deliverTime=e.deliverTime);var I=Object(s.a)({},c),y=Object(s.a)({},c,{activityAlias:e.activityAlias||""});a.push(p),i.push(I),r.push(y),e.canyinId&&t.canyinIds.push(e.canyinId),(e.ingredientInfoList||[]).forEach(t=>{a.push({kdtId:t.kdtId,goodsId:t.goodsId,skuId:t.skuId,num:e.num,price:t.price,extensions:{tpps:u}}),r.push({kdtId:t.kdtId,goodsId:t.goodsId,skuId:t.skuId})})}),{config:t,items:a,sellers:n,source:{itemSources:i,orderFrom:"cart"},ump:{activities:r}}}}})}})); 
 			}); 	require("packages/showcase-template/components/showcase/takeaway-bottom/index.js");
 		__wxRoute = 'packages/showcase-template/components/showcase/takeaway-cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/components/showcase/takeaway-cart/index.js';	define("packages/showcase-template/components/showcase/takeaway-cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g7YX",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{g7YX:function(e,r,t){t.r(r);var a=t("rqVN");Object(a.b)({properties:{showTakeoutCart:{type:Boolean},takeoutCartData:{type:Array}},externalClasses:["iphonex-class"],methods:{onTakeoutCartMaskClick(){this.triggerEvent("toggle",!1)},onClearCart(){this.triggerEvent("clear")},handleGoodsNumChange(e){var{value:r}=e.detail,{alias:t,skuId:a}=e.currentTarget.dataset;this.triggerEvent("change",{num:r,alias:t,skuId:a})}}})}})); 
 			}); 	require("packages/showcase-template/components/showcase/takeaway-cart/index.js");
 		__wxRoute = 'packages/showcase-template/components/showcase/takeaway-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/components/showcase/takeaway-detail/index.js';	define("packages/showcase-template/components/showcase/takeaway-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DIex",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{DIex:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("rqVN");Object(s.b)({properties:{show:{type:Boolean},tagAlias:{type:String},tagId:{type:Number},goodsInfo:{type:Object},choosedGoods:{type:Object}},methods:{onClose(){this.triggerEvent("close-preview")},onChange(e){var{goodsInfo:t,tagAlias:a,tagId:s}=this.data;this.triggerEvent("change",Object(o.a)({},e.detail,{goods:t,tagAlias:a,tagId:s}))},onOverlimit(e){var{goodsInfo:t,tagAlias:a,tagId:s}=this.data;this.triggerEvent("overlimit",Object(o.a)({},e.detail,{goods:t,tagAlias:a,tagId:s}))}}})}})); 
 			}); 	require("packages/showcase-template/components/showcase/takeaway-detail/index.js");
 		__wxRoute = 'packages/showcase-template/new-take-away/components/takeawat-coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/new-take-away/components/takeawat-coupon/index.js';	define("packages/showcase-template/new-take-away/components/takeawat-coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b9MZ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{b9MZ:function(e,t,r){r.r(t);var s=r("rqVN");Object(s.b)({properties:{coupon:{type:Object,value:{}}},methods:{onTake(){0!==this.data.coupon.stock_qty&&this.triggerEvent("take",this.data.coupon)}}})}})); 
 			}); 	require("packages/showcase-template/new-take-away/components/takeawat-coupon/index.js");
 		__wxRoute = 'packages/showcase-template/new-take-away/components/takeaway-dialog/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/new-take-away/components/takeaway-dialog/index.js';	define("packages/showcase-template/new-take-away/components/takeaway-dialog/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("8erQ",{"8erQ":function(e,r){Component({properties:{show:{type:Boolean,value:!1},notice:{type:String,value:""},promotionStr:{type:String,value:""}},methods:{onClose(){this.triggerEvent("close")}}})}}); 
 			}); 	require("packages/showcase-template/new-take-away/components/takeaway-dialog/index.js");
 		__wxRoute = 'packages/showcase-template/new-take-away/components/takeaway-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/new-take-away/components/takeaway-goods/index.js';	define("packages/showcase-template/new-take-away/components/takeaway-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("X68A",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{X68A:function(t,e,o){o.r(e);var a=o("Fcif"),s=o("rqVN");Object(s.b)({properties:{tagAlias:{type:String},tagId:{type:Number},goodsId:{type:Number},goodsInfo:{type:Object,value:{}},choosedGoods:{type:Object,value:{}},showSoldNum:{type:Boolean,default:!0}},data:{loading:!0,goods:{}},observers:{goodsInfo(t){t&&this.setYZData({loading:!1,goods:t})}},ready(){var{goodsId:t}=this.data;this.ob=this.createIntersectionObserver(),this.ob.relativeToViewport({bottom:-10}).observe(".goods-item-"+t,()=>{this.triggerEvent("relative-to-viewport",{id:t}),this.ob.disconnect()})},methods:{onTap(){var{goods:t,tagAlias:e,tagId:o}=this.data;this.triggerEvent("preview",{goods:t,tagAlias:e,tagId:o})},onChange(t){var{goods:e,tagAlias:o,tagId:s}=this.data;this.triggerEvent("change",Object(a.a)({},t.detail,{goods:e,tagAlias:o,tagId:s}))},onOverlimit(t){var{goods:e,tagAlias:o,tagId:s}=this.data;this.triggerEvent("overlimit",Object(a.a)({},t.detail,{goods:e,tagAlias:o,tagId:s}))}}})}})); 
 			}); 	require("packages/showcase-template/new-take-away/components/takeaway-goods/index.js");
 		__wxRoute = 'packages/showcase-template/new-take-away/components/takeaway-header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/new-take-away/components/takeaway-header/index.js';	define("packages/showcase-template/new-take-away/components/takeaway-header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wmnj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wmnj:function(e,t,r){r.r(t);var i=r("RY8z"),o=getApp();Component({properties:{showHomepageUrl:{type:Boolean,value:!1},showRecordUrl:{type:Boolean,value:!0},showSwitchOfflineShop:Boolean,shopStyle:{type:String,value:"center"},noticeContent:String,title:String,logo:{type:String,value:"https://img01.yzcdn.cn/upload_files/2017/11/27/FsQbwe4BB_y0eEbjQ-2bm_XLfT0z.png"},promotionStr:String},methods:{handleHomeClick(){i.a.switchTab({url:"/packages/home/dashboard/index"})},handleRecordClick(){i.a.switchTab({url:o.getUsercenterPage()})},handleSingleLinkClick(){this.data.showRecordUrl?this.handleRecordClick():this.handleHomeClick()},showActivityDialogHandler(){this.triggerEvent("show")},navigateToSearchHandler(){this.triggerEvent("search")}}})}})); 
 			}); 	require("packages/showcase-template/new-take-away/components/takeaway-header/index.js");
 		__wxRoute = 'packages/showcase-template/ribeca/ribeca-menu/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/ribeca/ribeca-menu/index.js';	define("packages/showcase-template/ribeca/ribeca-menu/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6HXn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6HXn":function(e,t,n){n.r(t);var r=n("hIZB");Component({properties:{menuList:{type:Array},showMenuList:{type:Boolean},menuIcon:{type:String},showMenu:{type:Boolean},menuIconTop:{type:Number,value:16}},methods:{showMenuList(){this.triggerEvent("toggleMenuList")},handleMenuItemTap(e){var{index:t}=e.currentTarget.dataset,n=this.data.menuList[t],s=n.link_type;Object(r.a)(s,n)}}})}})); 
 			}); 	require("packages/showcase-template/ribeca/ribeca-menu/index.js");
 		__wxRoute = 'packages/showcase-template/ribeca/ribeca-pics/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/ribeca/ribeca-pics/index.js';	define("packages/showcase-template/ribeca/ribeca-pics/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DodN",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{DodN:function(t,e,a){a.r(e);var s=a("hIZB"),i=a("RY8z"),o=getApp();Component({properties:{picList:{type:Array},showMemberCenter:{type:Number},showContactCustomerService:{type:Number},showMenuList:{type:Boolean}},attached(){var t=!0;o.getSystemInfoSync().windowHeight/o.getSystemInfoSync().windowWidth<1.4&&(t=!1),this.setData({cur:0,lastY:0,showBottomIcon:t})},methods:{linkToStoreInfo(){var t="https://h5.youzan.com/v2/showcase/cert?no_footer=1&no_btn=1&kdt_id="+o.getKdtId();i.a.navigate({url:"/pages/common/webview-page/index?title=店铺信息&src="+encodeURIComponent(t)})},handlePicTap(t){if(this.data.showMenuList)this.triggerEvent("toggleMenuList");else{var{index:e}=t.currentTarget.dataset;if(e===this.data.cur){var a=this.data.picList[e],i=a.link_type;Object(s.a)(i,a)}else this.setData({cur:e});var{length:o}=this.data.picList;this.data.cur===o-1?this.setData({bottomFixed:!0}):this.setData({bottomFixed:!1})}},handlePicTouchmove(t){if(0===this.data.flag)if(this.data.showMenuList)this.triggerEvent("toggleMenuList");else{var e=t.touches[0].pageY,a=e-this.data.lastY,{length:s}=this.data.picList;a<0?this.data.cur<s-1&&this.setData({cur:this.data.cur+1}):this.data.cur>0&&this.setData({cur:this.data.cur-1}),this.data.cur===s-1?this.setData({bottomFixed:!0}):this.setData({bottomFixed:!1}),this.data.lastY=e,this.data.flag=1}},handlePicTouchstart(t){this.data.flag=0,this.data.lastY=t.touches[0].pageY},handlePicTouchend(){this.data.flag=0},gotoMemberCenter(){Object(s.a)("usercenter",{})},onContactBack:i.a.contactBack}})}})); 
 			}); 	require("packages/showcase-template/ribeca/ribeca-pics/index.js");
 		__wxRoute = 'packages/showcase-template/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/showcase-template/index.js';	define("packages/showcase-template/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("np5l",Object.assign({},require("./c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EA6O:function(e,t,a){a.d(t,"a",function(){return c}),a.d(t,"b",function(){return i});var r=a("a1Mm"),s=a("Hhx2");function c(e){var{marketing:t,spu:a,processProcedure:c}=e,{goods:i}=e;return i.imageUrl||(i.imageUrl="/upload_files/no_pic.png"),i.picture=i.picUrl=Object(r.a)(i.imageUrl,"!300x300.jpg"),i.bigPicUrl=Object(r.a)(i.imageUrl,"!750x0.jpg"),t&&t.activities[0]&&t.activities[0].spu?(i.sku=Object(s.a)(t.activities[0].spu),i.activity=t.activities[0]):i.sku=Object(s.a)(a),i.price=i.sku.minPrice,{goods:i={alias:i.alias,id:i.id,title:i.title,picture:i.picture,sellPoint:i.sellPoint,totalStock:i.totalStock,picUrl:i.picUrl,sku:i.sku,activity:i.activity,price:i.price,bigPicUrl:i.bigPicUrl,processProcedure:c,hideStock:i.hideStock}}}function i(e,t){var a={};return Object.keys(e).forEach((r,s)=>{var{name:c}=t[s],i=e["message_"+s];c&&(a[c]=i)}),a}},J8p1:function(e,t,a){var r=a("DXKY"),s=a("Fcif"),c=e=>{var t=(e=>e.reduce((e,t,a)=>{var{type:r}=t;try{var c=Object.keys(e[r]||{}).length;return e[r]=Object(s.a)({},e[r]||{},{[a]:c+1}),e}catch(t){return e}},{}))(e);return e.map((e,a)=>{var{type:r}=e,c=(t[r]||{})[a],i=c?{componentIndex:c-1}:{};return Object(s.a)({},e,i)})},i={__featurePages:{},setFirstScreenComponents(e,t){this.__featurePages[t+"_firstScreen"]=c(e)},clearFirstScreenComponents(e){delete this.__featurePages[e+"_firstScreen"]},getFirstScreenComponents(e){return this.__featurePages[e+"_firstScreen"]},getCurPageAllComponents(e){return this.__featurePages[e]||[]},setShowcaseComponents(e,t,a,s){e=function(e,t){void 0===t&&(t=!1);var a=t;return e.map(e=>("search"===e.type&&(a?e.positionType="0":a=1==+e.positionType||a),e))}(e,a),e=c(e),this.__featurePages[s]=e,r.a.on("feature-load:start"+s,()=>{r.a.trigger("feature-load:init"+s,[])}),r.a.on("feature-load:more"+s,e=>{var{startIndex:t,size:a}=e,c=this.__featurePages[s],i=c.slice(t,t+a);r.a.trigger("feature-load:show-component"+s,{components:i,startIndex:t,allComponents:c,hasLoadFirstScreen:!!this.__featurePages[s+"_firstScreen"]})})},clearShowcaseComponents(e){r.a.off("feature-load:init"+e),r.a.off("feature-load:show-component"+e),r.a.off("feature-load:start"+e),r.a.off("feature-load:more"+e),delete this.__featurePages[e]}};t.a=i},gc3r:function(e,t,a){a.d(t,"b",function(){return p}),a.d(t,"a",function(){return f});var r=a("Fcif"),s=a("jA1y"),c=a("vgcL"),i=a("2wjL"),o=a("u8kV"),n=a("rDSc"),u=a("8B9M"),l=function(e,t){e||!1!==t.isNeedShareMore&&this.setYZData({salesman:t})},p=e=>{var t=Object(n.a)(Object(r.a)({},e,{path:e.url}),"url");return Object(s.c)(t)},f=function(e){var{scene:t,sst:a,gst:s,getSalesmanData:n=l,query:f}=e,g=Object(u.a)()||{},d=g.getToken()||{},{route:m="",options:h={}}=Object(o.d)(),b=f||h,v=i.a.add(m,b),_={gst:s=s||Object(c.e)(t),sst:a,sourceUrl:v},{yzUserId:j}=d;Object(c.f)({url:v,logParams:g.logger.getLogParams&&g.logger.getLogParams(),userId:j,request:p}),Object(c.a)(Object(r.a)({},_)),Object(c.b)({},n.bind(this))}},np5l:function(e,t,a){a.r(t);var r=a("Fcif"),s=a("JQZX"),c=a("Fvgl"),i=a("qJXH"),o=a("IzBn"),n=a("RY8z"),u=a("rDSc"),l=a("2wjL"),p=a("kXxN"),f=a("a9+m"),g=a("qz+5"),d=a("UMxI"),m=getApp();Object(i.b)(o.a,p.a,g.a,f.a,d.a,{onLoad(){setTimeout(()=>{var e,t=getCurrentPages()||[],{showcaseTplfromRoute:a=""}=(null==(e=t[0])?void 0:e.options)||{},r=/packages\/(ext-)?home\/dashboard\/index/.test(decodeURIComponent(a))?1:4;this.setYZData({showShopPopManager:!0,source:r})},2e3)},showShowcaseComponents(e,t,a,s){void 0===t&&(t=0),void 0===s&&(s=!1);var i=c.a.themes[t]||"";switch(this.setYZData({type:i}),i){case"default":this.fetchDefaultThemeDataSuccess(e,a,s);break;case"category-double11":this.fetchcategoryThemeDataSuccess(e,a,s),this.setYZData({showTabbar:!0});break;case"takeAway":this.fetchTakeAwayThemeDataSuccess(e,a,s);break;case"ribecaCustom":this.fetchRibecaThemeDataSuccess(e,a,s);break;case"feature":if(this.options.fromRoute){var o=l.a.add("/"+decodeURIComponent(this.options.fromRoute),Object(u.a)(Object(r.a)({},this.options),["fromRoute"]));n.a.redirect({url:o});break}}},onContactBack:n.a.contactBack,fetchGoodsByTagAlias(e,t,a){void 0===t&&(t=1),m.carmen({api:"weapp.wsc.tag.items/1.0.0/get",query:{alias:e,page_size:a.page_size||20,page_no:t},success:e=>{Object(s.a)(e.items,e=>{e.pic_url||(e.pic_url="/upload_files/no_pic.png")}),a.success&&a.success(e)},fail:e=>{a.fail&&a.fail(e)},complete:()=>{a.complete&&a.complete()}})}})}})); 
 			}); 	require("packages/showcase-template/index.js");
 	